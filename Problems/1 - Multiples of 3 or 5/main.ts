import { time } from '../bench';

export function solve() {
    const limit: number = 1000;
    let sum: number = 0;
    for (let i: number = 3; i < limit; i += 3) {
        if (i % 5 === 0) continue;
        sum += i;
    }

    for (let i: number = 5; i < limit; i += 5) {
        sum += i;
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
