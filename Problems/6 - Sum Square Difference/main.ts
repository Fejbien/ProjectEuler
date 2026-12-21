import { time } from '../bench';

export function solve() {
    const till: number = 100;
    let sumSquared: number = 0;
    for (let i: number = 1; i <= till; i++) {
        sumSquared += i;
    }
    sumSquared *= sumSquared;

    let squaredSum: number = 0;
    for (let i: number = 1; i <= till; i++) {
        squaredSum += i * i;
    }

    return sumSquared - squaredSum;
}

if (import.meta.main) {
    console.log(time(solve));
}
