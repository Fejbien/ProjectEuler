import { time } from '../bench';

export function solve() {
    const searchedNth = 10_001;
    let nth = searchedNth - 1;

    function isPrime(n: number): boolean {
        if (n <= 1) return false;
        if (n == 2 || n == 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (let i = 5; i * i <= n; i = i + 6)
            if (n % i == 0 || n % (i + 2) == 0) return false;
        return true;
    }

    let i = 3;
    while (nth > 0) {
        if (isPrime(i)) nth--;
        i += 2;
    }
    i -= 2;

    return i;
}

if (import.meta.main) {
    console.log(time(solve));
}
