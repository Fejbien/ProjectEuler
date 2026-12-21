import { time } from '../bench';

export function solve() {
    const n: number = 1000;
    const check = (a: number, b: number, c: number): boolean =>
        a * a + b * b === c * c;

    for (let a: number = 2; a < Math.round(n / 3); a++) {
        for (let b: number = a + 1; b < Math.round(n / 2); b++) {
            let c = n - a - b;
            if (check(a, b, c)) {
                return a * b * c;
            }
        }
    }

    return -1;
}

if (import.meta.main) {
    console.log(time(solve));
}
