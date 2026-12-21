import { Skeleton } from '../ui/skeleton';

const CardShell = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xl border border-neutral-200 bg-white p-5">
        {children}
    </div>
);

const PriceCardSkeleton = () => (
    <CardShell>
        <Skeleton className="h-8 w-28" />
        <Skeleton className="mt-3 h-4 w-36" />
    </CardShell>
);

const SavingsBreakdownSkeleton = () => (
    <CardShell>
        <Skeleton className="h-5 w-48" />
        <div className="mt-4 space-y-3">
            {[100, 60, 35, 15].map((width, i) => (
                <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-4 w-28 shrink-0" />
                    <div className="flex-1">
                        <Skeleton className="h-3.5" />
                    </div>
                    <Skeleton className="h-4 w-14 shrink-0" />
                </div>
            ))}
        </div>
    </CardShell>
);

const LineBreakdownSkeleton = () => (
    <CardShell>
        <Skeleton className="h-5 w-28" />
        <div className="mt-3 divide-y divide-neutral-200">
            {[0, 1].map((i) => (
                <div key={i} className="space-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-4 w-44" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-3.5 w-full max-w-md" />
                </div>
            ))}
        </div>
    </CardShell>
);

const CtaSkeleton = () => (
    <div className="flex flex-col gap-3 rounded-xl bg-neutral-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-9 w-36" />
    </div>
);

const ActionsSkeleton = () => (
    <div className="flex flex-col gap-2 sm:flex-row">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-44" />
        <Skeleton className="h-10 w-36" />
    </div>
);

const ReportSkeleton = () => (
    <main className="min-h-screen bg-white text-neutral-900" aria-busy="true">
        <div className="mx-auto my-2 flex w-full max-w-3xl flex-col space-y-4 px-4 md:my-8">
            <p role="status" className="sr-only">
                Loading your report
            </p>

            <div className="flex flex-col space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <PriceCardSkeleton />
                    <PriceCardSkeleton />
                    <PriceCardSkeleton />
                </div>
                <SavingsBreakdownSkeleton />
                <LineBreakdownSkeleton />
                <CtaSkeleton />
                <ActionsSkeleton />
            </div>
        </div>
    </main>
);

export default ReportSkeleton;
