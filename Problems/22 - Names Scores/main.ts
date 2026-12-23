import { time } from '../bench';

const fileURL = new URL('./names.txt', import.meta.url);
const text = await Bun.file(fileURL).text();

export function solve() {
    const names: string[] = text
        .slice(1, text.length - 1)
        .split('\",\"')
        .sort();

    const letterScore = (s: string): number =>
        s
            .split('')
            .reduce((a: number, c: string) => a + (c.charCodeAt(0) - 64), 0);

    let sum: number = 0;
    for (let i: number = 0; i < names.length; i++)
        sum += (i + 1) * letterScore(names[i]);

    return sum;
}

if (import.meta.main) {
    console.log(time(solve));
}
