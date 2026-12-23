import { time } from '../bench';

export function solve() {
    const searchedPermutation = 1_000_000;
    const permutate: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const permutations: string[] = [];

    // ive seen people do some direct indexing making this number out of the index but fuck it
    // lets just do all, its sub 1s anyway so thats fine for me
    const bt = (index: number, curr: number[]) => {
        if (curr.length === permutate.length) {
            permutations.push(curr.join(''));
            return;
        }

        for (let i: number = 0; i < permutate.length; i++) {
            if (curr.includes(permutate[i])) continue;
            curr.push(permutate[i]);
            bt(index + 1, curr);
            curr.pop();
        }
    };

    bt(0, []);

    return permutations[searchedPermutation - 1];
}

if (import.meta.main) {
    console.log(time(solve));
}
