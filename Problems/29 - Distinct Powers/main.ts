import { time } from '../bench';

export function solve() {
    const limit: bigint = 100n;
    const set: Set<bigint> = new Set();
    for (let a: bigint = 2n; a <= limit; a++)
        for (let b: bigint = 2n; b <= limit; b++) set.add(a ** b);

    return set.size;
}

if (import.meta.main) {
    console.log(time(solve));
}
