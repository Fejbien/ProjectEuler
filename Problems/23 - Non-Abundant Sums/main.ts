import { time } from '../bench';

export function solve() {
    const limit: number = 28123;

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

    const abundantCheck = (n: number): boolean =>
        divisors(n).reduce((a, c) => a + c) > n;

    const abundantSet: Set<number> = new Set();
    for (let i: number = 12; i < limit; i++)
        if (abundantCheck(i)) abundantSet.add(i);

    const abundantArr = Array.from(abundantSet);

    let sum: number = 0;
    for (let i: number = 0; i < limit; i++) {
        let j: number = 0;
        let findResult: boolean = false;
        while (abundantArr[j] < i) {
            const searched = i - abundantArr[j];
            if (abundantSet.has(searched)) {
                findResult = true;
                break;
            }
            j++;
        }

        if (!findResult) sum += i;
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
