import { z } from 'zod';

export const taskInputValidator = z.object({
    task: z
        .string()
        .min(10, {
            message:
                'Describe your workload in a few words, for example: 40k support chats a month.',
        })
        .max(1000, {
            message: "That's too long. Keep it under 1,000 characters.",
        }),
});

export type taskInputType = z.infer<typeof taskInputValidator>;
