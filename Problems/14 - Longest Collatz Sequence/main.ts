import { time } from '../bench';

export function solve() {
    const limit: number = 1_000_000;

    const memo: Map<number, number> = new Map();
    let max: number = -1;
    let maxNumber: number = -1;
    for (let i: number = 2; i <= limit; i++) {
        let n: number = i;
        let count: number = 0;
        while (n !== 1) {
            count++;
            if (memo.has(n)) {
                count += memo.get(n) || 0;
                memo.set(i, count);
                break;
            }
            if (n % 2 === 0) n = n / 2;
            else {
                n = (3 * n + 1) / 2;
                count++;
            }
        }
        if (count > max) {
            max = count;
            maxNumber = i;
        }
    }

    return maxNumber;
}

if (import.meta.main) {
    console.log(time(solve));
}
