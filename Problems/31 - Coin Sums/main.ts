import { time } from '../bench';

export function solve() {
    const limit: number = 200;
    const coins: number[] = [1, 2, 5, 10, 20, 50, 100, 200];

    let count: number = 0;
    const bt = (curr: number[], index: number, sum: number) => {
        if (sum === limit) {
            count++;
            return;
        }

        for (let i = index; i < coins.length; i++) {
            const coin = coins[i];
            if (sum + coin > limit) continue;
            curr.push(coin);
            bt(curr, i, sum + coin);
            curr.pop();
        }
    };

    bt([], 0, 0);

    return count;
}

if (import.meta.main) {
    console.log(time(solve));
}
