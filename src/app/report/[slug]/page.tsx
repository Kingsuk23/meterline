import ReportContent from '@/components/report-content';
import ReportSkeleton from '@/components/skeleton/report-skeleton';
import React, { Suspense } from 'react';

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
