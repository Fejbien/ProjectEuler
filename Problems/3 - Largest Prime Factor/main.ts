import { time } from '../bench';

export function solve() {
    let target: number = 600851475143;

    if (target < 2) return -1;
    let lf: number = -1;

    while (target % 2 === 0) {
        lf = 2;
        target = Math.floor(target / 2);
    }

    let factor: number = 3;
    while (factor * factor <= target) {
        if (target % factor === 0) {
            lf = factor;
            target = Math.floor(target / factor);
        } else {
            factor += 2;
        }
    }

    if (target > 1) {
        lf = target;
    }

    return lf;
}

if (import.meta.main) {
    console.log(time(solve));
}
