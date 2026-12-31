"""Train one placement-independent 12-8-8-2 model with NumPy and Adam."""
import argparse
from pathlib import Path
import numpy as np
from metrics import report


def features(sites):
    density, profile, slope, interior = sites[:, 2].T
    tau, local, broad, roof = sites[:, 3].T
    cosine, sun, view = sites[:, 4, :3].T
    # Give the first few cells and directions in the solar aureole more
    # resolution. Neither transform depends on a scene or light identity.
    return np.ascontiguousarray(np.stack((
        density, profile, slope, np.log2(1+np.minimum(12, interior)),
        local, broad, np.log2(1+tau), np.log2(1+roof),
        1/(1.18-cosine), sun, view, 1/(1+tau)), axis=1), dtype='f4')


def forward(x, params):
    a, b, c, d, e, f = params
    first = np.maximum(0, x @ a + b)
    second = np.maximum(0, first @ c + d)
    return first, second, second @ e + f


def train(data, epochs, batch, seed):
    rng = np.random.default_rng(seed)
    x = features(data['samples'])
    mean, std = x.mean(axis=0, dtype='f8').astype('f4'), x.std(axis=0, dtype='f8').astype('f4')
    x = (x-mean)/std
    target = np.sqrt(data['reference'][:, 1:3]).astype('f4')
    params = []
    for src, dst in [(12, 8), (8, 8), (8, 2)]:
        w = rng.normal(0, np.sqrt(1.6/src), (src, dst)).astype('f4')
        params.extend([w, np.full(dst, .15, dtype='f4')])
    momentum = [np.zeros_like(p) for p in params]
    rms = [np.zeros_like(p) for p in params]
    step = 0
    assert sum(p.size for p in params) == 194
    for epoch in range(epochs):
        order = rng.permutation(len(x))
        lr = .00018+.0045*(.5+.5*np.cos(np.pi*epoch/epochs))
        for lo in range(0, len(order), batch):
            ids = order[lo:lo+batch]
            a, b = x[ids], target[ids]
            h, k, out = forward(a, params)
            # Fit square roots of indirect transport. Give very bright
            # sunward scatter a little more weight to preserve its energy.
            z = (out-b)*(1+.56*b)/len(ids)
            y = (z @ params[4].T)*(k > 0)
            v = (y @ params[2].T)*(h > 0)
            grad = [a.T @ v, v.sum(0), h.T @ y, y.sum(0), k.T @ z, z.sum(0)]
            step += 1
            alpha = lr * np.sqrt(1-.999**step)/(1-.9**step)
            for p, m, r, g in zip(params, momentum, rms, grad):
                m *= .9
                m += .1*g
                r *= .999
                r += .001*g*g
                p -= alpha*m/(np.sqrt(r)+1e-8)
        if epoch % 10 == 0 or epoch == epochs-1:
            error = forward(x, params)[2]-target
            print(epoch+1, 'training RMS on square roots', np.round(np.sqrt((error*error).mean(0)), 5),
                  flush=True)
    # Fold normalisation into the first affine transform.
    params[0] /= std[:, None]
    params[1] -= mean @ params[0]
    return params


def array(values):
    return ','.join(f'{v:.8f}' for v in values.flatten())


def shader(params):
    # GLSL constructors consume columns. Each input component owns one
    # column of four output weights. Three translates this same code to WGSL.
    result = [
        'vec2 formIndirect(vec4 physical,vec4 light,float cosine,float elevation,float up){',
        '  vec4 a=vec4(physical.xyz,log2(1.+min(12.,physical.w)));',
        '  vec4 b=vec4(light.gb,log2(1.+light.r),log2(1.+light.a));',
        '  vec4 c=vec4(1./(1.18-cosine),elevation,up,1./(1.+light.r));'
    ]
    for layer, src, dst in [(0, 'abc', 'de'), (1, 'de', 'fg')]:
        w, bias = params[2*layer:2*layer+2]
        for j, name in enumerate(dst):
            rows = slice(4*j, 4*j+4)
            terms = [f'  vec4 {name}=max(vec4(0.),vec4({array(bias[rows])})']
            for i, key in enumerate(src):
                mat = w[4*i:4*i+4, rows]
                terms.append(f'    mat4({array(mat)})*{key}')
            result.append('+\n'.join(terms)+');')
    w, bias = params[-2:]
    for i, name in enumerate(['solar', 'sky']):
        result.append(f'  float {name}=max(0.,{bias[i]:.8f}+dot(f,vec4({array(w[:4,i])}))+'
                      f'dot(g,vec4({array(w[4:,i])})));')
    result.extend(['  return vec2(solar*solar,sky*sky);', '}'])
    return '\n'.join(result)+'\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('test-results/cloud-reference'))
    parser.add_argument('--epochs', type=int, default=90)
    parser.add_argument('--batch', type=int, default=2048)
    parser.add_argument('--seed', type=int, default=90518)
    action = parser.add_mutually_exclusive_group()
    action.add_argument('--emit', action='store_true', help='Install a previously qualified candidate')
    action.add_argument('--evaluate', type=Path, help='Score existing weights on another test corpus')
    args = parser.parse_args()
    root = args.root
    if args.emit:
        target = Path(__file__).resolve().parents[2] / 'src/clouds/form-network.js'
        source = (root / 'candidate.glsl').read_text()
        target.write_text('// Generated by tools/cloud-reference/train.py from our own transport samples.\n'
                          'export const formNetwork=/*glsl*/`\n' + source + '`;\n', newline='\n')
        return
    if args.evaluate:
        with np.load(args.evaluate) as weights:
            params = [weights[f'arr_{i}'] for i in range(6)]
    else:
        params = train(np.load(root / 'train.npz'), args.epochs, args.batch, args.seed)
        (root / 'candidate.glsl').write_text(shader(params))
        np.savez(root / 'candidate.npz', *params)
    test = np.load(root / 'test.npz')
    out = forward(features(test['samples']), params)[2]
    report(root, test, np.maximum(0, out)**2)


if __name__ == '__main__':
    main()
