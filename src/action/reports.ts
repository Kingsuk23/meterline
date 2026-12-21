'use server';

import { db } from '@/db';
import { reports } from '@/db/schema';
import { handleError } from '@/lib/api/response';
import { appError, ok } from '@/lib/api/result';
import { eq } from 'drizzle-orm';

export const getReports = async (id: string) => {
    try {
        const [report] = await db
            .select()
            .from(reports)
            .where(eq(reports.id, id))
            .limit(1);

        if (!report) {
            throw new appError('NOT_FOUNT', "We don't found your report");
        }

        return ok(report);
    } catch (error) {
        return handleError(error);
    }
};
