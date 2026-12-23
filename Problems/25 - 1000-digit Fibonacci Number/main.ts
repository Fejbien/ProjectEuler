import { time } from '../bench';

export function solve() {
    const limit: number = 1000;
    const fib: bigint[] = [1n, 1n];
    let index: number = 3;
    while ((fib[0] > fib[1] ? fib[0] : fib[1]).toString().length < limit) {
        if (index % 2 === 0) fib[0] += fib[1];
        else fib[1] += fib[0];

        index++;
    }

    return index - 1;
}

if (import.meta.main) {
    console.log(time(solve));
}
