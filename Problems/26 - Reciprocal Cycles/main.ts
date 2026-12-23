import { time } from '../bench';

export function solve() {
    const limit: number = 1000;

    const divisionLength = (n: number): number => {
        const digits: number[] = [];
        const remainders: number[] = [];
        let curr = 10;
        while (true) {
            let dig = Math.floor(curr / n);
            curr = curr % n;
            if (remainders.includes(curr)) break;

            digits.push(dig);
            remainders.push(curr);
            curr *= 10;

            if (curr === 0) return 0;
            while (curr < n) {
                curr *= 10;
                digits.push(0);
            }
        }

        while (remainders[0] !== curr) remainders.shift();

        return remainders.length;
    };

    let maxL: number = 0;
    let maxD: number = 0;
    for (let i: number = 2; i < limit; i++) {
        const curr = divisionLength(i);
        if (maxL < curr) {
            maxL = curr;
            maxD = i;
        }
    }

    return maxD;
}

if (import.meta.main) {
    console.log(time(solve));
}
