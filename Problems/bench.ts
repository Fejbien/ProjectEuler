export const time = <T>(fn: () => T): T => {
    const start = Bun.nanoseconds();
    const out = fn();
    console.log(`time: ${((Bun.nanoseconds() - start) / 1e6).toFixed(2)} ms`);
    return out;
};
