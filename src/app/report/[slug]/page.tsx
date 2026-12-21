import ReportContent from '@/components/report-content';
import ReportSkeleton from '@/components/skeleton/report-skeleton';
import { Suspense } from 'react';

import type { Metadata } from 'next';
import { getReports } from '@/action/reports';
import { toDollars } from '@/lib/money-formatter';

const SITE_NAME = 'LLM Cost Optimizer';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const report = await getReports(slug);

    if (!report.success) {
        return { title: SITE_NAME };
    }

    const lowSavings = report.data.optimisedCents < 50;

    const title = lowSavings
        ? 'Already running an efficient LLM setup'
        : `Potential LLM savings: $${toDollars(report.data.annualSavingCents)}/year`;

    const description = lowSavings
        ? 'This stack is already close to optimal. Check your own LLM costs for free.'
        : 'See how much you could save on your LLM API bill.';

    return {
        title,
        description,
        openGraph: { title, description, type: 'website' },
        twitter: { card: 'summary_large_image', title, description },
    };
}

const Report = ({ params }: PageProps<'/report/[slug]'>) => {
    return (
        <main>
            <Suspense fallback={<ReportSkeleton />}>
                <ReportContent params={params} />
            </Suspense>
        </main>
    );
};

export default Report;
