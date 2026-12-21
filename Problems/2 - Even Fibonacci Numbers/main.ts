import { time } from '../bench';

export function solve() {
    const limit: number = 4_000_000;
    const fib: number[] = [1, 1];
    let counter: number = 0;
    let sum: number = 0;

    while (fib[0] < limit && fib[1] < limit) {
        const newVal: number = fib[0] + fib[1];
        if (newVal > limit) break;

        if (newVal % 2 === 0) sum += newVal;

        if (counter % 2 === 0) fib[0] = newVal;
        else fib[1] = newVal;
        counter++;
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
