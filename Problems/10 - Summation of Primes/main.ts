import { time } from '../bench';

export function solve() {
    const limit: number = 2_000_000;
    function isPrime(n: number): boolean {
        if (n <= 1) return false;
        if (n == 2 || n == 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (let i = 5; i * i <= n; i = i + 6)
            if (n % i == 0 || n % (i + 2) == 0) return false;
        return true;
    }

    let sum: number = 2;
    for (let i: number = 3; i < limit; i += 2) if (isPrime(i)) sum += i;

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
