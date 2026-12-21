import { ImageResponse } from 'next/og';

import { getReports } from '@/action/reports';
import { toDollars } from '@/lib/money-formatter';

export const runtime = 'nodejs';
export const alt = 'LLM cost savings report';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const report = await getReports(slug);

    if (!report.success) {
        return new ImageResponse(
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#0b1020',
                    color: 'white',
                    fontSize: 56,
                }}
            >
                Meterline: LLM Cost Optimizer
            </div>,
            size,
        );
    }

    const monthly = report.data.optimisedCents;
    const annual = monthly * 12;
    const lowSavings = monthly < 50;

    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 64,
                background: 'linear-gradient(135deg, #0b1020 0%, #1b2a5c 100%)',
                color: 'white',
            }}
        >
            <div style={{ display: 'flex', fontSize: 32, opacity: 0.8 }}>
                Meterline: LLM Cost Optimizer
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', fontSize: 36, opacity: 0.85 }}>
                    {lowSavings
                        ? 'Already running an efficient LLM setup'
                        : 'Potential LLM savings'}
                </div>
                <div
                    style={{
                        display: 'flex',
                        fontSize: 160,
                        fontWeight: 800,
                        color: lowSavings ? '#cbd5e1' : '#4ade80',
                        lineHeight: 1.05,
                    }}
                >
                    {toDollars(annual)}
                    <span
                        style={{
                            fontSize: 48,
                            marginLeft: 16,
                            alignSelf: 'flex-end',
                            paddingBottom: 24,
                        }}
                    >
                        / year
                    </span>
                </div>
            </div>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 30,
                }}
            >
                <div style={{ display: 'flex' }}>
                    {toDollars(report.data.currentCents)}/mo →{' '}
                    {toDollars(report.data.optimisedCents)}/mo
                </div>
                <div style={{ display: 'flex', opacity: 0.8 }}>
                    Check your own stack, free
                </div>
            </div>
        </div>,
        size,
    );
}
