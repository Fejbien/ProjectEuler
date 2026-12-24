import { time } from '../bench';
import { numberToDigits } from '../helpers';

export function solve() {
    const getLimit = (max: number): number => {
        let d: number = 1;
        while (max * d >= 10 ** d) d++;
        return max * (d - 1);
    };

    const factorialLookup: number[] = [1];
    for (let i: number = 1; i < 10; i++) {
        factorialLookup[i] = factorialLookup[i - 1] * i;
    }
    const limit: number = getLimit(factorialLookup[9]);

    let sum: number = 0;
    for (let i: number = 3; i < limit; i++) {
        if (
            i ===
            numberToDigits(i)
                .map((n) => factorialLookup[n])
                .reduce((a, c) => a + c, 0)
        )
            sum += i;
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
