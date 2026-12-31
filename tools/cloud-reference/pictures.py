"""Compare full projected lighting at shared first collisions, without haze."""
import argparse
import json
from pathlib import Path
from time import perf_counter
import numpy as np
from PIL import Image
import moderngl as gl
from trace import inputs, reference, texture
from metrics import norm


def camera(form, width, height):
    w, h, d = form['size']
    s = np.tan(np.deg2rad(39/2))
    distance = form['zoom']*(max(h/.82, w/(width/height*.72))/(2*s)+.13*d)
    yaw = form['yaw']
    rise = min(form['rise'], np.arcsin(min(1, (form['altitude']-150)/distance)))
    eye = np.array([np.sin(yaw)*np.cos(rise), -np.sin(rise), np.cos(yaw)*np.cos(rise)])
    tilt = rise + form['aim']
    look = np.array([np.sin(yaw)*np.cos(tilt), -np.sin(tilt), np.cos(yaw)*np.cos(tilt)])
    side = np.array([np.cos(yaw), 0, -np.sin(yaw)])
    up = np.cross(look, side)
    j, i = np.indices((height, width))
    offset = np.stack((i+.5-width/2, height/2-j-.5), axis=-1).reshape(-1, 2)
    view = (offset @ np.stack((side, up)))*(2*s/height)-look
    rays = np.zeros((height*width, 2, 4), dtype='f4')
    rays[:, 0, :3] = eye*distance/form['size']+.5
    rays[:, 1, :3] = view/np.linalg.norm(view, axis=1, keepdims=True)
    return rays


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('test-results/cloud-reference'))
    parser.add_argument('--width', type=int, default=256)
    parser.add_argument('--paths', type=int, default=2048)
    parser.add_argument('--kind')
    parser.add_argument('--light', type=int)
    args = parser.parse_args()
    w, h = args.width, round(args.width*9/16)
    root = args.root
    recipe = json.loads((root / 'scene.json').read_text())
    ctx = gl.create_standalone_context(require=430)
    code = ('#version 430\nuniform vec3 sunDir;\n#define PICTURE\n#define BOUNCES 2048\n'
            + f"const float sigma={recipe['formExtinction']};\n"
            + (root / 'analytic.glsl').read_text()
            + (root / 'candidate.glsl').read_text().replace('formIndirect', 'learnedIndirect')
            + Path(__file__).with_name('transport.comp').read_text())
    shader = ctx.compute_shader(code)
    tile = texture(ctx, root / 'noise.raw', (recipe['tileWidth'],)*3, 4, True)
    tile.use(0)
    inputs(shader, {'formNoise': 0, 'formData0': 1, 'formBounds0': 2, 'formLightGrid': 3})
    all_images = []
    def errors(a, b, target, noise):
        return {key: norm(error, target) for key, error in [
            ('analytic', a-target), ('network', b-target), ('noise', noise)]}
    report = dict(width=w, height=h, paths=args.paths, bounces=2048, cases=[])
    for i, form in enumerate(recipe['forms']):
        name, uniforms = form['kind'], form['uniforms']
        if args.kind and name != args.kind:
            continue
        shape, support = uniforms['formCells0'][:3], uniforms['formMap0'][:3]
        inputs(shader, uniforms)
        data = texture(ctx, root / (name + '.profile'), shape, 1)
        bounds = texture(ctx, root / (name + '.support'), support, 4)
        data.use(1)
        bounds.use(2)
        rays = camera(form, w, h)
        for j, light in enumerate(recipe['angles']):
            if light['split'] != 'test' or (args.light is not None and j != args.light):
                continue
            started = perf_counter()
            grid = texture(ctx, root / f'{name}-{j}.light', support, 4)
            grid.use(3)
            shader['sunDir'].value = light['dir']
            avg, err = reference(ctx, shader, rays, 1253+17*i+613*j, args.paths, 4096)
            # Keep evaluation linear. Only the diagnostic contact sheet
            # has a shared display curve. Left to right, analytic, MLP, MC.
            ref = avg[:, :2].sum(1)
            analytic, learned = avg[:, 4:6].sum(1), avg[:, 6:].sum(1)
            noise = err[:, :2].sum(1)
            triplet = np.stack([analytic, learned, ref], axis=1)
            all_images.append(np.column_stack((triplet, noise)))
            projected = np.hstack([v.reshape(h, w) for v in triplet.T])
            display = (projected/(1+projected))**(1/2.2)
            Image.fromarray(np.uint8(255*display)).save(root / f'{name}-{j}.png')
            np.savez_compressed(root / f'{name}-{j}-pixels.npz', signal=avg, error=err, width=w, height=h)
            metrics = errors(analytic, learned, ref, noise)
            report['cases'].append(dict(form=name, elevation=light['degrees'], **metrics))
            print(name, light['degrees'], f'{perf_counter()-started:.1f}s',
                  'analytic / learned / MC noise', *(f'{v:.3%}' for v in metrics.values()), flush=True)
            grid.release()
        data.release()
        bounds.release()
    a, b, answer, noise = np.concatenate(all_images).T
    report['combined'] = errors(a, b, answer, noise)
    print('All', *(f'{v:.3%}' for v in report['combined'].values()))
    (root / 'projections.json').write_text(json.dumps(report, indent=2)+'\n')
    ctx.release()


if __name__ == '__main__':
    main()
