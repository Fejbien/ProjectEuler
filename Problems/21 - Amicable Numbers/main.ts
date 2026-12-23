import { time } from '../bench';

export function solve() {
    const limit: number = 10_000;

    const sumDivisors = (arr: number[]): number => arr.reduce((a, c) => a + c);
    const divisors = (n: number): number[] => {
        const result: number[] = [];
        const large: number[] = [];

        let num = 1;
        while (num * num <= n) {
            if (n % num === 0) {
                if (num === n / num) {
                    result.push(num);
                } else {
                    result.push(num);
                    large.push(n / num);
                }
            }
            num++;
        }

        for (let i = large.length - 1; i > 0; i--) result.push(large[i]);
        return result;
    };

    const sumDivisorsArr: number[] = new Array(limit).fill(0);
    for (let i = 2; i < limit; i++)
        sumDivisorsArr[i] = sumDivisors(divisors(i));

    let sum = 0;
    for (let a = 2; a < limit; a++) {
        const b = sumDivisorsArr[a];
        if (b > a && b < limit && sumDivisorsArr[b] === a) {
            sum += a + b;
        }
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
