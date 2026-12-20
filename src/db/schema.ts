import { UserWorkloadInput } from '@/schemas/user-workload-validator';
import { StoredReport } from '@/types/report';
import {
    pgTable,
    uuid,
    text,
    jsonb,
    integer,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';

export const reports = pgTable(
    'reports',
    {
        id: uuid('id').defaultRandom().primaryKey(),
        slug: text('slug').notNull().unique(),
        input: jsonb('input').$type<UserWorkloadInput>().notNull(),
        result: jsonb('result').$type<StoredReport>().notNull(),
        currentCents: integer('current_cents').notNull(),
        optimisedCents: integer('optimised_cents').notNull(),
        annualSavingCents: integer('annual_saving_cents').notNull(),
        createdAt: timestamp('created_at').defaultNow().notNull(),
    },
    (t) => [index('reports_created_idx').on(t.createdAt)],
);

export const leads = pgTable('leads', {
    id: uuid('id').defaultRandom().primaryKey(),
    reportId: uuid('report_id')
        .references(() => reports.id)
        .notNull(),
    email: text('email').notNull(),
    company: text('company'),
    role: text('role'),
    spendBand: text('spend_band'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
