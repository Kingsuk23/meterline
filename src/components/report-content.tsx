import { getReports } from '@/action/reports';
import PriceCard from './price-card';
import InnerWrapper from './inner-wrapper';
import SavingsBreakdown from './savings-breakdown';
import LineBreakdown from './line-breakdown';
import MeterlineCta from './meterline-cta';
import ReportActions from './report-actions';
import { toDollars } from '@/lib/money-formatter';

const ReportContent = async ({
    params,
}: {
    params: Promise<{ slug: string }>;
}) => {
    const { slug } = await params;
    const result = await getReports(slug);

    if (!result.success) {
        console.error(result);
        return null;
    }

    const { annualSavingCents, currentCents, optimisedCents } = result.data;

    return (
        <main className="min-h-screen bg-white text-neutral-900">
            <div className="mx-auto my-2 flex w-full max-w-3xl flex-col space-y-4 px-4 md:my-8">
                <InnerWrapper className="flex flex-col space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <PriceCard
                            price={toDollars(currentCents)}
                            hint="You spend now per month"
                        />
                        <PriceCard
                            price={toDollars(optimisedCents)}
                            hint="You could spend per month"
                        />
                        <PriceCard
                            variant="highlight"
                            price={toDollars(annualSavingCents)}
                            hint="Savings per year"
                        />
                    </div>

                    <SavingsBreakdown levers={result.data.result.levers} />
                    <LineBreakdown
                        lines={result.data.result.lines}
                        formatCents={toDollars}
                    />
                    <MeterlineCta
                        monthlySavingCents={currentCents - optimisedCents}
                        reportSlug={slug}
                    />
                    <ReportActions reportId={slug} />
                </InnerWrapper>
            </div>
        </main>
    );
};

export default ReportContent;
