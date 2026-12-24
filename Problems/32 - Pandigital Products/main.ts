import { time } from '../bench';

export function solve() {
    const limit: number = 99999;

    const isPandigital = (n: number): boolean => {
        const seen: number[] = new Array(10);
        let count: number = 0;
        while (n > 0) {
            const digit: number = n % 10;
            if (digit === 0 || seen[digit] === 1) return false;

            seen[digit] = 1;
            count++;
            n = Math.floor(n / 10);
        }

        for (let i = 1; i <= count; i++) if (seen[i] === 0) return false;
        return true;
    };

    const set: Set<number> = new Set();
    let sum: number = 0;
    for (let i: number = 1; i < limit; i++) {
        for (let j: number = i; j < limit; j++) {
            const product: number = i * j;
            const stringAll: string =
                product.toString() + i.toString() + j.toString();

            if (stringAll.length > 9) break;
            if (stringAll.length !== 9) continue;
            if (!set.has(product) && isPandigital(Number(stringAll))) {
                set.add(product);
                sum += product;
            }
        }
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
