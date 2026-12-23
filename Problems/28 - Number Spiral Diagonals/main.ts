import { time } from '../bench';

export function solve() {
    const limit: number = 1_001;
    const sideLimit: number = Math.floor(limit / 2);
    let sum: number = 1;
    let lastNumber: number = 1;
    let side: number = 0;
    for (let i: number = 0; i < sideLimit; i++) {
        side += 2;
        for (let i: number = 0; i < 4; i++) {
            lastNumber += side;
            sum += lastNumber;
        }
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
