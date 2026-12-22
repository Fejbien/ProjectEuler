import { time } from '../bench';

export function solve() {
    const start: number = 1901;
    const end: number = 2001;
    const daysM = [31, -1, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const daysInFeb = (year: number): number => {
        if (year % 4 !== 0) return 28;
        if (year % 100 === 0 && year % 400 !== 0) return 28;
        return 29;
    };

    let days: number = 1;
    let sum: number = 0;
    // start - 1 has to start on monday or pick other year
    for (let i = 0; i < 12; i++)
        days += i == 1 ? daysInFeb(start - 1) : daysM[i];

    for (let i: number = start; i < end; i++) {
        for (let j: number = 0; j < 12; j++) {
            if (days % 7 === 0) sum++;
            days += j === 1 ? daysInFeb(i) : daysM[j];
        }
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
