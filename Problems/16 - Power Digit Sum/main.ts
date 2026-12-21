import { time } from '../bench';

export function solve() {
    const exp: bigint = 1000n;
    return (2n ** exp)
        .toString()
        .split('')
        .map(Number)
        .reduce((a, c) => a + c);
}

if (import.meta.main) {
    console.log(time(solve));
}
