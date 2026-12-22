import { time } from '../bench';

export function solve() {
    const n: number = 100;

    // Same as before lazy bigint B)
    let factorial: bigint = 1n;
    for (let i: number = 1; i <= n; i++) {
        factorial *= BigInt(i);
    }

    return factorial
        .toString()
        .split('')
        .map(Number)
        .reduce((a, c) => a + c);
}

if (import.meta.main) {
    console.log(time(solve));
}
