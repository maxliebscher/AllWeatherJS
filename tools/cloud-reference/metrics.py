"""Compare linear transfer coefficients. No exposure or display transform."""
import argparse
import json
from pathlib import Path
import numpy as np


def norm(error, target):
    return float(np.linalg.norm(error) / np.linalg.norm(target))


def evaluate(answer, pred):
    total = answer.sum(1)
    estimate = pred.sum(1)
    return {
        'direct': norm(pred[:, 0]-answer[:, 0], answer[:, 0]),
        'indirect': norm(pred[:, 1]-answer[:, 1], answer[:, 1]),
        'sky': norm(pred[:, 2]-answer[:, 2], answer[:, 2]),
        'combined': norm(estimate-total, total),
        'mae': float(np.abs(estimate-total).mean()),
        'bias': float((estimate-total).mean())
    }


def report(root, dataset, model=None):
    desc = json.loads((root / 'scene.json').read_text())
    ids = dataset['ids']
    target = dataset['reference'][:, :3]
    live = dataset['samples'][:, 5, :3]
    total = target.sum(1)
    output = dict(paths=int(dataset['paths']), bounces=int(dataset['bounces']), sites=len(ids),
                  noise=norm(dataset['error'][:, :3].sum(1), total),
                  tails=(dataset['reference'][:, 4:].sum(0)/total.sum()).tolist(),
                  survival=float(dataset['reference'][:, 3].mean()), cases=[])
    print('Sample count, paths, bounces', len(ids), output['paths'], output['bounces'])
    print('Split-half RMS noise estimate', round(output['noise'], 6))
    print('Energy beyond 32, 128, 512 and 1024 collisions', np.round(output['tails'], 7))
    print('Form                    Sun  analytic   learned   direct indirect     sky    MAE    bias')
    for i, j in np.unique(ids, axis=0).tolist()+[(-1, -1)]:
        pick = (ids[:, 0] == i) & (ids[:, 1] == j) if i >= 0 else np.ones(len(ids), bool)
        kind = desc['forms'][i]['kind'] if i >= 0 else 'All'
        sun = desc['angles'][j]['degrees'] if j >= 0 else 0
        answer = target[pick]
        a = evaluate(answer, live[pick])
        record = dict(form=kind, elevation=sun, analytic=a)
        learned = '-'
        if model is not None:
            b = evaluate(answer, np.column_stack((live[pick, 0], model[pick])))
            record['network'] = b
            learned = f"{b['combined']:.2%}"
        output['cases'].append(record)
        print(f"{kind:22} {sun:4.0f} {a['combined']:9.2%} {learned:>9} {a['direct']:8.2%}"
              f" {a['indirect']:8.2%} {a['sky']:7.2%} {a['mae']:6.3f} {a['bias']:+7.3f}")
    (root / 'errors.json').write_text(json.dumps(output, indent=2)+'\n')
    return output


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('test-results/cloud-reference'))
    args = parser.parse_args()
    report(args.root, np.load(args.root / 'test.npz'))
