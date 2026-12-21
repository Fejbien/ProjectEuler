import { time } from '../bench';

export function solve() {
    // lt 62 btw B)
    const sizeInPage = 20;
    const size: number = sizeInPage + 1;
    const matrix: number[][] = [];
    for (let i: number = 0; i < size; i++) {
        matrix[i] = [];
        matrix[i][0] = 1;
        matrix[0][i] = 1;
    }

    for (let y: number = 1; y < size; y++)
        for (let x: number = 1; x < size; x++)
            matrix[y][x] = matrix[y][x - 1] + matrix[y - 1][x];

    return matrix[size - 1][size - 1];
}

if (import.meta.main) {
    console.log(time(solve));
}
