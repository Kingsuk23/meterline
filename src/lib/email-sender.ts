'use server';
import { transporter } from './email';
import { LeadPayload } from '@/schemas/lead-schema';
import { appError } from './api/result';

const COPY: Record<LeadPayload['intent'], { subject: string; intro: string }> =
    {
        report: {
            subject: 'Your LLM cost report',
            intro: 'Here is the link to your saved report.',
        },
        call: {
            subject: 'Your LLM cost report and your call request',
            intro: "Thanks for asking to talk. We'll be in touch soon. Your report is here in the meantime.",
        },
        price_alert: {
            subject: "You're on the price-drop list",
            intro: "We'll email you when prices change for your stack. Your report is here.",
        },
    };

export async function sendReportEmail(params: {
    to: string;
    slug: string;
    intent: LeadPayload['intent'];
}) {
    const { subject, intro } = COPY[params.intent];
    const url = `${process.env.NEXT_PUBLIC_APP_URL}/report/${encodeURIComponent(params.slug)}`;

    const { error } = await transporter.sendMail({
        from: process.env.EMAIL_FROM!,
        to: params.to,
        subject,
        text: `${intro}\n\n${url}`,
        html: `<p>${intro}</p><p><a href="${url}">View your report</a></p>`,
    });

    if (error) throw new appError('FORBIDDEN', error.message);
}
