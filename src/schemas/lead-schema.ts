import { z } from 'zod';

export const SPEND_BANDS = [
    'Under $1k',
    '$1k–$5k',
    '$5k–$20k',
    '$20k–$100k',
    'Over $100k',
] as const;

export const leadSchema = z.object({
    email: z
        .string()
        .min(1, 'Enter your email')
        .email('Enter a valid email')
        .max(254),
    company: z.string().max(100).optional(),
    role: z.string().max(100).optional(),
    spendBand: z.enum(SPEND_BANDS).or(z.literal('')).optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

export const leadPayloadSchema = leadSchema.extend({
    reportId: z.string().min(1).max(100),
    intent: z.enum(['call', 'report', 'price_alert']),
});

export type LeadPayload = z.infer<typeof leadPayloadSchema>;
