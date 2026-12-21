import { time } from '../bench';

export function solve() {
    const till: number = 20;
    const check = (num: number): boolean => {
        for (let i: number = till; i >= 1; i--) if (num % i !== 0) return false;
        return true;
    };

    let i: number = till;
    while (!check(i)) i += till;

    return i;
}

if (import.meta.main) {
    console.log(time(solve));
}
