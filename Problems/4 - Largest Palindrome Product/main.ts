import { time } from '../bench';

export function solve() {
    const check = (num: number): boolean => {
        let s = Math.abs(num).toString();
        for (let i = 0; i < s.length / 2; i++) {
            if (s[i] !== s[s.length - i - 1]) return false;
        }
        return true;
    };

    for (let i: number = 999; i >= 900; i--) {
        for (let j: number = 999; j >= 900; j--) {
            const n = i * j;
            if (check(n)) return n;
        }
    }

    return -1;
}

if (import.meta.main) {
    console.log(time(solve));
}
