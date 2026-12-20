import { time } from '../bench';

function solve() {
    const till: number = 20;
    const check = (num: number): boolean => {
        for (let i: number = till; i >= 1; i--) if (num % i !== 0) return false;
        return true;
    };

    let i: number = till;
    while (!check(i)) i += till;

    return i;
}

console.log(time(solve));
