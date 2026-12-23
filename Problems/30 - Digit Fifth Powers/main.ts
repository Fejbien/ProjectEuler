import { time } from '../bench';

export function solve() {
    function numberToDigits(n: number): number[] {
        const res: number[] = [];
        while (n !== 0) {
            res.push(n % 10);
            n = Math.floor(n / 10);
        }
        return res;
    }

    const limit: number = 354294;

    const checkNumber = (n: number): boolean => {
        const digits = numberToDigits(n);
        return n === digits.reduce((a, c) => a + c ** 5, 0);
    };

    let sum: number = 0;
    for (let i: number = 2; i <= limit; i++) if (checkNumber(i)) sum += i;

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
