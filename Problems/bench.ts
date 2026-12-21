import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const formatter = (ms: number) =>
    ms < 1 ? `${(ms * 1000).toFixed(1)}µs` : `${ms.toFixed(2)}ms`;

export const time = <T>(fn: () => T): T => {
    const start = Bun.nanoseconds();
    const out = fn();
    const elapsedMs = (Bun.nanoseconds() - start) / 1e6;
    console.log(`time: ${formatter(elapsedMs)}`);
    return out;
};

export type BenchStats = {
    runs: number;
    warmup: number;
    minMs: number;
    avgMs: number;
    maxMs: number;
    result: unknown;
};

export function bench<T>(
    fn: () => T,
    runs: number,
    warmup: number
): BenchStats {
    for (let i = 0; i < warmup; i++) fn();

    const times: number[] = [];
    let result: unknown;

    for (let i = 0; i < runs; i++) {
        const start = Bun.nanoseconds();
        result = fn();
        times.push((Bun.nanoseconds() - start) / 1e6);
    }

    return {
        runs,
        warmup,
        minMs: Math.min(...times),
        maxMs: Math.max(...times),
        avgMs: times.reduce((sum, t) => sum + t, 0) / times.length,
        result,
    };
}

const formatProblem = (folder: string) => {
    // love regex101.com
    const match = folder.match(/^(\d+)\s*-\s*(.+)$/);
    return match ? `${match[1]} - \`${match[2]}\`` : `\`${folder}\``;
};

if (import.meta.main) {
    const runs = Number(process.env.RUNS ?? 50);
    const warmup = Number(process.env.WARMUP ?? 10);
    const problemsDir = import.meta.dir;
    const only = Bun.argv[2];

    const entries = await readdir(problemsDir, { withFileTypes: true });
    const folders = entries
        .filter((e) => e.isDirectory() && e.name !== 'template')
        .map((e) => e.name)
        .filter((name) => !only || Number(name.split(' ')[0]) === Number(only))
        .sort((a, b) => {
            const diff = Number(a.split(' ')[0]) - Number(b.split(' ')[0]);
            return diff !== 0 ? diff : a.localeCompare(b);
        });

    const rows = [];
    for (const folder of folders) {
        if (folder === 'template') continue;
        const mod = await import(join(problemsDir, folder, 'main.ts'));
        if (typeof mod.solve !== 'function') continue;

        const stats = bench(mod.solve, runs, warmup);
        rows.push({
            problem: formatProblem(folder),
            min: formatter(stats.minMs),
            avg: formatter(stats.avgMs),
            max: formatter(stats.maxMs),
            result: String(stats.result),
        });
    }

    const headers = {
        problem: 'Problem',
        min: 'Min',
        avg: 'Avg',
        max: 'Max',
        result: 'Result',
    };

    const w = {
        problem: Math.max(
            headers.problem.length,
            ...rows.map((r) => r.problem.length)
        ),
        min: Math.max(headers.min.length, ...rows.map((r) => r.min.length)),
        avg: Math.max(headers.avg.length, ...rows.map((r) => r.avg.length)),
        max: Math.max(headers.max.length, ...rows.map((r) => r.max.length)),
        result: Math.max(
            headers.result.length,
            ...rows.map((r) => r.result.length)
        ),
    };

    const line = (
        p: string,
        min: string,
        avg: string,
        max: string,
        res: string
    ) =>
        `| ${p.padEnd(w.problem)} | ${min.padEnd(w.min)} | ${avg.padEnd(w.avg)} | ${max.padEnd(w.max)} | ${res.padEnd(w.result)} |`;

    console.log(
        line(
            headers.problem,
            headers.min,
            headers.avg,
            headers.max,
            headers.result
        )
    );
    console.log(
        `| ${'-'.repeat(w.problem)} | ${'-'.repeat(w.min)} | ${'-'.repeat(w.avg)} | ${'-'.repeat(w.max)} | ${'-'.repeat(w.result)} |`
    );
    for (const r of rows) {
        console.log(line(r.problem, r.min, r.avg, r.max, r.result));
    }
}
