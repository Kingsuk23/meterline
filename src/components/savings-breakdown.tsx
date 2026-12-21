import { LEVER_CONFIG } from '@/constants/lever-config';
import { toDollars } from '@/lib/money-formatter';
import { LeverSavings } from '@/types/result-types';
import { cn } from 'cn';

interface SavingsBreakdownProps {
    levers: LeverSavings;
    className?: string;
}

const SavingsBreakdown = ({ levers, className }: SavingsBreakdownProps) => {
    const rows = LEVER_CONFIG.map((config) => ({
        ...config,
        savingCents: levers[config.key] ?? 0,
    })).filter((row) => row.savingCents > 0);

    const max = Math.max(...rows.map((r) => r.savingCents), 1);

    return (
        <section
            aria-labelledby="savings-heading"
            className={cn(
                'w-full rounded-xl border border-neutral-200 bg-white p-4 sm:p-5',
                className,
            )}
        >
            <h2
                id="savings-heading"
                className="mb-4 text-base font-semibold text-neutral-900"
            >
                Where the savings come from
            </h2>

            <ul className="space-y-3">
                {rows.map((row, index) => {
                    const width = Math.max((row.savingCents / max) * 100, 2);

                    return (
                        <li
                            key={row.key}
                            className="grid grid-cols-[110px_1fr_64px] items-center gap-3 text-sm sm:grid-cols-[140px_1fr_72px]"
                        >
                            <span className="truncate text-neutral-700">
                                <span className="mr-1.5 text-neutral-400">
                                    {index + 1}.
                                </span>
                                {row.label}
                            </span>

                            <div
                                className="h-3 w-full rounded-full bg-neutral-100"
                                role="img"
                                aria-label={`${row.label}: ${toDollars(row.savingCents)} per month`}
                            >
                                <div
                                    className={cn(
                                        'h-3 rounded-full',
                                        row.barClass,
                                    )}
                                    style={{ width: `${width}%` }}
                                />
                            </div>

                            <span className="text-right font-medium tabular-nums text-neutral-900">
                                {toDollars(row.savingCents)}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default SavingsBreakdown;
