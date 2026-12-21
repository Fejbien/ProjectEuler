import { stringWidth } from 'bun';
import { time } from '../bench';

export function solve() {
    const limit: number = 1_000;

    function converter(n: number): string {
        const special: Map<number, string> = new Map([
            [1, 'one'],
            [2, 'two'],
            [3, 'three'],
            [4, 'four'],
            [5, 'five'],
            [6, 'six'],
            [7, 'seven'],
            [8, 'eight'],
            [9, 'nine'],
            [10, 'ten'],
            [11, 'eleven'],
            [12, 'twelve'],
            [13, 'thirteen'],
            [14, 'fourteen'],
            [15, 'fifteen'],
            [16, 'sixteen'],
            [17, 'seventeen'],
            [18, 'eighteen'],
            [19, 'nineteen'],
        ]);
        if (special.has(n)) return special.get(n)!;

        if (n < 100) {
            const tens: Map<number, string> = new Map([
                [2, 'twenty'],
                [3, 'thirty'],
                [4, 'forty'],
                [5, 'fifty'],
                [6, 'sixty'],
                [7, 'seventy'],
                [8, 'eighty'],
                [9, 'ninety'],
            ]);
            return (
                tens.get(Math.floor(n / 10))! +
                (n % 10 === 0 ? '' : converter(n % 10))
            );
        }

        if (n < 1_000)
            return (
                converter(Math.floor(n / 100)) +
                'hundred' +
                (n % 100 === 0 ? '' : 'and' + converter(n % 100))
            );

        if (n < 10_000)
            return (
                converter(Math.floor(n / 1_000)) +
                'thousand' +
                (n % 1_000 === 0 ? '' : 'and' + converter(n % 1_000))
            );

        return '';
    }

    let sum: number = 0;
    for (let i: number = 1; i <= limit; i++) {
        sum += converter(i).length;
    }

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
