import { buildReason } from '@/lib/build-resone';
import { ReportLine } from '@/types/result-types';

type Props = {
    lines: ReportLine[];
    formatCents: (cents: number) => string;
    modelName?: (modelId: string) => string;
};

const LineBreakdown = ({
    lines,
    formatCents,
    modelName = (id) => id,
}: Props) => {
    return (
        <section
            aria-labelledby="line-by-line"
            className="rounded-xl border border-neutral-200 bg-white p-5"
        >
            <h2 id="line-by-line" className="text-base font-medium">
                Line by line
            </h2>

            <ul className="mt-3 divide-y divide-neutral-200">
                {lines.map((line, index) => {
                    const savingCents = line.currentCents - line.optimisedCents;
                    const hasSaving = savingCents > 0;
                    const sameModel = line.fromModelId === line.toModelId;

                    return (
                        <li
                            key={`${line.label}-${index}`}
                            className="py-3 first:pt-0 last:pb-0"
                        >
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                                <span className="font-medium">
                                    {line.label}
                                </span>

                                <span className="text-sm text-neutral-700">
                                    {sameModel ? (
                                        <>
                                            {modelName(line.fromModelId)} (keep)
                                        </>
                                    ) : (
                                        <>
                                            {modelName(line.fromModelId)}
                                            <span
                                                aria-hidden="true"
                                                className="mx-2"
                                            >
                                                →
                                            </span>
                                            <span className="sr-only">
                                                {' '}
                                                changes to{' '}
                                            </span>
                                            {modelName(line.toModelId)}
                                        </>
                                    )}
                                </span>

                                <span
                                    className={
                                        hasSaving
                                            ? 'text-sm font-medium text-green-700'
                                            : 'text-sm text-neutral-500'
                                    }
                                >
                                    {hasSaving
                                        ? `saves ${formatCents(savingCents)}/mo`
                                        : 'already efficient'}
                                </span>
                            </div>

                            <p className="mt-1 text-sm text-neutral-600">
                                {buildReason(line.levers)}
                            </p>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default LineBreakdown;
