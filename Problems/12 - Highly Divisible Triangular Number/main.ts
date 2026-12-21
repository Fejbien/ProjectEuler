import { time } from '../bench';

export function solve() {
    const count = (n: number): number => {
        if (n <= 0) return 0;
        let divisors = 1;

        let count = 0;
        while (n % 2 === 0) {
            n = Math.floor(n / 2);
            count++;
        }
        divisors *= count + 1;

        let factor = 3;
        while (factor * factor <= n) {
            if (n % factor === 0) {
                count = 0;
                while (n % factor === 0) {
                    n = Math.floor(n / factor);
                    count++;
                }
                divisors *= count + 1;
            }
            factor += 2;
        }

        if (n > 1) return divisors * 2;
        return divisors;
    };

    let counter: number = 0;
    // guess we can start higher but i would want to time fromt the beginning
    let n: number = 1;
    while (counter <= 500) {
        if (n % 2 === 0) {
            counter = Math.max(counter, count(n / 2) * count(n + 1));
        } else {
            counter = Math.max(counter, count(n) * count((n + 1) / 2));
        }
        n++;
    }

    return (n * (n - 1)) / 2;
}

if (import.meta.main) {
    console.log(time(solve));
}
