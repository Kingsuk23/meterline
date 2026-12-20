import { UserWorkloadInput } from '@/schemas/user-workload-validator';
import { customAlphabet } from 'nanoid';
import { analyzeWorkload } from './analyze-workload';
import { StoredReport } from '@/types/report';
import { db } from '@/db';
import { reports } from '@/db/schema';
const makeSlug = customAlphabet('23456789abcdefghijkmnpqrstuvwxyz', 10);

const cents = (n: number) => Math.round(n * 100);

export const saveReport = async (
    input: UserWorkloadInput,
    report: ReturnType<typeof analyzeWorkload>,
) => {
    const slug = makeSlug();

    const result: StoredReport = {
        lines: report.lines.map((l) => ({
            label: l.label,
            fromModelId: l.from.id,
            toModelId: l.to.id,
            currentCents: cents(l.current),
            optimisedCents: cents(l.optimised),
            levers: {
                downgrade: cents(l.levers.downgrade),
                caching: cents(l.levers.caching),
                batch: cents(l.levers.batch),
                meterline: cents(l.levers.meterline),
            },
        })),
        levers: {
            downgrade: cents(report.levers.downgrade),
            caching: cents(report.levers.caching),
            batch: cents(report.levers.batch),
            meterline: cents(report.levers.meterline),
        },
    };

    await db.insert(reports).values({
        slug,
        input,
        result,
        currentCents: cents(report.current),
        optimisedCents: cents(report.optimised),
        annualSavingCents: cents(report.annualSaving),
    });

    return slug;
};
