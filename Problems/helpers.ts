// Well, i will just put functions here that were usefull
// and as i will make a new solution i will just commit it
// with the function pasted in so the solve function
// has everything it need to be a solution without having
// to go into spearte files, 1 file 1 solution
// and pasted from helpers will be on top of the solution function
// just like here but without export

export function isPrime(n: number): boolean {
    if (n <= 1) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;

    let factor = 5;
    while (factor * factor <= n) {
        if (n % factor === 0 || n % (factor + 2) === 0) return false;
        factor += 6;
    }

    return true;
}

export function factorial(n: number): number {
    if (n < 1) return 1;
    let res: number = 1;
    for (let i: number = 2; i <= n; i++) res *= i;

    return res;
}

export function numberToDigits(n: number): number[] {
    const res: number[] = [];
    while (n !== 0) {
        res.push(n % 10);
        n = Math.floor(n / 10);
    }
    return res;
}
