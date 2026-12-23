import { time } from '../bench';

const fileURL = new URL('./triangle.txt', import.meta.url);
const text = await Bun.file(fileURL).text();

// This is exacly the same as problem 18
// it hs just input swapped for text file
export function solve() {
    const input: number[][] = text
        .split('\n')
        .map((arr) => arr.split(' ').map(Number));

    const output: number[][] = [];
    for (let i: number = 0; i < input.length; i++) output[i] = [];
    for (let i: number = 0; i < input[input.length - 1].length; i++) {
        output[input.length - 1][i] = input[input.length - 1][i];
    }
    for (let i: number = input.length - 2; i >= 0; i--) {
        for (let j: number = 0; j < input[i].length; j++) {
            output[i][j] =
                input[i][j] + Math.max(output[i + 1][j], output[i + 1][j + 1]);
        }
    }

    return output[0][0];
}

if (import.meta.main) {
    console.log(time(solve));
}
