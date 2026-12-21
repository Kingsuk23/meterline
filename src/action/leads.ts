'use server';

import { db } from '@/db';
import { leads, reports } from '@/db/schema';
import { handleError } from '@/lib/api/response';
import { appError, ok } from '@/lib/api/result';
import { sendReportEmail } from '@/lib/email-sender';
import { checkRateLimiter } from '@/lib/rate-limit/check-rate-limiter';
import { leadPayloadSchema, LeadPayload } from '@/schemas/lead-schema';
import { eq } from 'drizzle-orm';

export const saveLeads = async (leadsValue: LeadPayload) => {
    try {
        const { success } = await checkRateLimiter('emailLimiter');

        if (!success) {
            throw new appError(
                'RATE_LIMITED',
                'Your excide the limit try again next day',
            );
        }

        const { email, company, role, spendBand, reportId, intent } =
            leadPayloadSchema.parse(leadsValue);

        console.log(spendBand);
        const isReport = await db
            .select()
            .from(reports)
            .where(eq(reports.id, reportId));

        if (!isReport) {
            throw new appError('NOT_FOUNT', 'Not found report');
        }

        const [getLeads] = await db
            .insert(leads)
            .values({
                spendBand,
                email,
                company,
                role,
                reportId,
            })
            .returning({ id: leads.id });

        await sendReportEmail({ to: email, slug: reportId, intent });
        return ok(getLeads);
    } catch (error) {
        return handleError(error);
    }
};
