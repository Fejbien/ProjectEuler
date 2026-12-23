import { time } from '../bench';

export function solve() {
    function isPrime(n: number): boolean {
        if (n <= 1) return false;
        if (n === 2 || n === 3) return true;
        if (n % 2 === 0 || n % 3 === 0) return false;

        let factor = 5;
        while (factor * factor <= n) {
            if (n % factor === 0 || n % (factor + 2) === 0) return false;
            factor += 6;
        }

        return true;
    }

    const continious = (a: number, b: number): number => {
        for (let i: number = 0; ; i++) {
            const n = i * i + i * a + b;
            if (n < 0 || !isPrime(n)) return i;
        }
    };

    let bestNum: number = 0;
    let bestA: number = 0;
    let bestB: number = 0;
    for (let a = -999; a <= 1001; a += 2) {
        for (let b = -999; b <= 1001; b += 2) {
            const num = continious(a, b);
            if (num > bestNum) {
                bestNum = num;
                bestA = a;
                bestB = b;
            }
        }
    }
    return bestA * bestB;
}

if (import.meta.main) {
    console.log(time(solve));
}
