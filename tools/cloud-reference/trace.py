"""Headless OpenGL 4.3 reference. Run fields.mjs before this script."""
import argparse
import json
from pathlib import Path
from time import perf_counter
import moderngl as gl
import numpy as np


def texture(ctx, path, dims, components, repeat=False):
    t = ctx.texture3d(tuple(dims), components, path.read_bytes(), alignment=1)
    t.repeat_x = t.repeat_y = t.repeat_z = repeat
    t.filter = gl.LINEAR, gl.LINEAR
    return t


def inputs(program, values):
    for name, value in values.items():
        if name in program:
            program[name].value = value


def run(ctx, program, rays, size, groups):
    raw = ctx.buffer(np.ascontiguousarray(rays, dtype='f4'))
    out = ctx.buffer(reserve=4 * size)
    raw.bind_to_storage_buffer(0)
    out.bind_to_storage_buffer(1)
    program.run(group_x=groups)
    ctx.memory_barrier()
    data = np.frombuffer(out.read(), dtype='f4')
    raw.release()
    out.release()
    return data


def pick(ctx, shader, shape, occupied, sun, count, seed, training):
    # Draw view axes independently of cloud type. Increase the probability
    # of sun-facing directions so the narrow forward lobe is represented.
    rng = np.random.default_rng(seed)
    n = 64 * ((count * 3 + 63) // 64)
    idx = rng.choice(occupied, n)
    w, h, d = shape
    q = np.stack((idx % w, (idx // w) % h, idx // (w * h)), axis=-1)
    q = (q + rng.random((n, 3))) / shape
    v = rng.normal(size=(n, 3))
    v /= np.linalg.norm(v, axis=1, keepdims=True)
    view = v + (rng.random((n, 1)) < .23) * 2.45 * np.array(sun)
    view /= np.linalg.norm(view, axis=1, keepdims=True)
    if training:
        # Add observers near the horizon and below the canopy, retaining
        # the spherical directions and interior examples for flight.
        m = len(view[::3])
        up = rng.uniform(.025, .73, m)
        yaw = rng.uniform(-np.pi, np.pi, m)
        r = np.sqrt(1-up*up)
        view[::3] = np.stack((r*np.sin(yaw), up, r*np.cos(yaw)), axis=1)
    rays = np.zeros((n, 2, 4))
    rays[:, 0, :3] = q
    rays[:, 0, 3] = rng.random(n) - .18
    rays[:, 1, :3] = view
    shader['seed'].value = seed
    data = run(ctx, shader, rays, n * 24, n // 64).reshape(n, 6, 4)
    valid = data[data[:, 0, 3] > 0]
    if len(valid) < count:
        raise ValueError(f'Only {len(valid)} valid sites for {count} requested')
    return valid[:count]


def reference(ctx, tracer, sites, seed, paths, chunk):
    # Each launch has at most chunk workgroups. Keep even a rare walk far
    # below a desktop driver's watchdog. Reduce independent half estimates
    # on the CPU in double precision for the convergence check.
    assert paths % 128 == 0
    n = len(sites)
    sums = np.zeros((2, n, 8))
    groups = min(paths // 128, max(1, chunk // n))
    while (paths // 128) % groups:
        groups -= 1
    rounds = paths // (128 * groups)
    tracer['groups'].value = groups
    block = max(1, chunk // groups)
    code = seed
    for half in range(2):
        for r in range(rounds):
            for i in range(0, n, block):
                batch = sites[i:i+block, :2]
                code = (code + 100003) % 4294967296
                tracer['seed'].value = code
                raw = run(ctx, tracer, batch, len(batch) * groups * 8, len(batch) * groups)
                sums[half, i:i+block] += raw.reshape(-1, groups, 8).mean(1, dtype='f8')
    sums /= rounds
    return sums.mean(0), (sums[0] - sums[1]) * .5


def verify(ctx, tracer, sigma):
    # Unit-density slab. The first-bounce sun return at a known depth is
    # independent of all later collisions. Also check the vacuum case.
    def phase(c, g):
        return (1-g*g) / (1+g*g-2*g*c)**1.5

    rays = np.zeros((3, 2, 4))
    rays[:, 0, :3] = [.5, .5, .5]
    rays[:, 1, :3] = [[0, 1, 0], [1, 0, 0], [0, -1, 0]]
    inputs(tracer, {'formScale0': [.025, .025, .025, 1], 'formCells0': [2, 2, 2, 42],
                    'formGrain0': [1, 1, 1, 0], 'sunDir': [0, 1, 0],
                    'formNoise': 0, 'formData0': 1, 'formBounds0': 2})
    support = ctx.texture3d((1, 1, 1), 4, bytes([0, 255, 255, 128]))
    support.use(2)
    for filled in [0, 1]:
        data = ctx.texture3d((1, 1, 1), 1, bytes([filled*255]))
        data.use(1)
        total, _ = reference(ctx, tracer, rays, 846532, 131072, 1024)
        c = rays[:, 1, 1]
        expected = .995 * (.87*phase(c, .765) + .13*phase(c, -.295)) * np.exp(-20*sigma*filled)
        np.testing.assert_allclose(total[:, 0], expected, rtol=.016)
        if not filled:
            np.testing.assert_allclose(total[:, 1], 0)
            # Horizontal view has exactly half of each lobe in the sky.
            np.testing.assert_allclose(total[1, 2], .995*(1+.14)*.5, atol=.005)
        data.release()
    support.release()
    print('Vacuum, hemispheres and Beer-Lambert slab passed.', flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('test-results/cloud-reference'))
    parser.add_argument('--split', choices=['test', 'train'], default='test')
    parser.add_argument('--sites', type=int, default=512)
    parser.add_argument('--paths', type=int, default=8192)
    parser.add_argument('--bounces', type=int, default=2048)
    parser.add_argument('--chunk', type=int, default=1024)
    parser.add_argument('--kind')
    parser.add_argument('--limit', type=int)
    args = parser.parse_args()
    root = args.root
    recipe = json.loads((root / 'scene.json').read_text())
    ctx = gl.create_standalone_context(require=430)
    print(ctx.info['GL_RENDERER'], args, flush=True)
    prefix = ('#version 430\nuniform vec3 sunDir;\n'
              + f"const float sigma={recipe['formExtinction']};\n"
              + (root / 'analytic.glsl').read_text() + '\n')
    code = Path(__file__).with_name('transport.comp').read_text()
    chooser = ctx.compute_shader(prefix + '#define PICK\n' + code)
    tracer = ctx.compute_shader(prefix + f'#define BOUNCES {args.bounces}\n' + code)
    n = recipe['tileWidth']
    tile = texture(ctx, root / 'noise.raw', (n, n, n), 4, True)
    tile.use(0)
    verify(ctx, tracer, recipe['formExtinction'])
    records, means, errors, ids = [], [], [], []
    for i, form in enumerate(recipe['forms']):
        name, uniforms = form['kind'], form['uniforms']
        if args.kind and name != args.kind:
            continue
        shape, support = uniforms['formCells0'][:3], uniforms['formMap0'][:3]
        profile = root / (name + '.profile')
        occupied = np.flatnonzero(np.fromfile(profile, 'u1') > 45)
        data = texture(ctx, profile, shape, 1)
        bounds = texture(ctx, root / (name + '.support'), support, 4)
        data.use(1)
        bounds.use(2)
        for shader in [chooser, tracer]:
            inputs(shader, {**uniforms, 'formNoise': 0, 'formData0': 1, 'formBounds0': 2, 'formLightGrid': 3})
        angles = [(j, a) for j, a in enumerate(recipe['angles']) if a['split'] == args.split]
        for j, light in angles[:args.limit]:
            started = perf_counter()
            sun = light['dir']
            grid = texture(ctx, root / f'{name}-{j}.light', support, 4)
            grid.use(3)
            for shader in [chooser, tracer]:
                shader['sunDir'].value = sun
            seed = 134851 + 63887 * i + 373 * j
            sites = pick(ctx, chooser, shape, occupied, sun, args.sites, seed, args.split == 'train')
            avg, err = reference(ctx, tracer, sites, seed, args.paths, args.chunk)
            grid.release()
            if not np.isfinite(avg).all() or not np.isfinite(sites).all():
                raise RuntimeError('Nonfinite radiance')
            records.append(sites)
            means.append(avg)
            errors.append(err)
            ids.append([[i, j]] * len(sites))
            print(name, j, f'{perf_counter()-started:.2f}s', 'means', avg.mean(0).round(5),
                  'analytic', sites[:, 5, :3].mean(0).round(4), flush=True)
        data.release()
        bounds.release()
    target = root / (args.split + '.npz')
    np.savez_compressed(target, samples=np.concatenate(records), reference=np.concatenate(means),
                        error=np.concatenate(errors), ids=np.concatenate(ids), paths=args.paths,
                        bounces=args.bounces)
    print(target)
    ctx.release()


if __name__ == '__main__':
    main()
