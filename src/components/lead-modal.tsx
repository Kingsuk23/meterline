'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { saveLeads } from '@/action/leads';
import {
    leadSchema,
    SPEND_BANDS,
    type LeadFormValues,
    type LeadPayload,
} from '@/schemas/lead-schema';
import { Input } from './ui/input';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectValue,
    SelectTrigger,
} from './ui/select';
import { Button } from './ui/button';
import { Loader } from 'lucide-react';

type Props = {
    reportId: string;
    intent: LeadPayload['intent'];
    title: string;
    description: string;

    triggerLabel: string;

    showExtraFields?: boolean;
};

const LeadModal = ({
    reportId,
    intent,
    title,
    description,
    triggerLabel,
    showExtraFields = true,
}: Props) => {
    const [open, setOpen] = useState(false);
    const [done, setDone] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setError,
        control,
        formState: { errors, isSubmitting },
    } = useForm<LeadFormValues>({
        resolver: zodResolver(leadSchema),
        defaultValues: { email: '', company: '', role: '', spendBand: '' },
    });

    const onSubmit = async (values: LeadFormValues) => {
        const result = await saveLeads({ ...values, reportId, intent });

        if (result.success) {
            setDone(true);
            return;
        }
        setError('root', {
            message: result.error.message ?? 'Something went wrong. Try again.',
        });
    };

    const onOpenChange = (next: boolean) => {
        setOpen(next);
        if (!next) {
            setTimeout(() => {
                reset();
                setDone(false);
            }, 150);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>
                <Button type="button">{triggerLabel}</Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>

                {done ? (
                    <div role="status" className="space-y-4">
                        <p className="text-sm text-neutral-700">
                            Thanks. Check your inbox for a link to your report.
                        </p>
                        <Button
                            type="button"
                            onClick={() => onOpenChange(false)}
                        >
                            Close
                        </Button>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                        className="space-y-3"
                    >
                        <label className="block text-sm">
                            Work email
                            <Input
                                placeholder="name@company.com"
                                aria-invalid={!!errors.email}
                                aria-describedby={
                                    errors.email ? 'email-error' : undefined
                                }
                                {...register('email')}
                            />
                        </label>
                        {errors.email && (
                            <p
                                id="email-error"
                                role="alert"
                                className="text-sm text-red-700"
                            >
                                {errors.email.message}
                            </p>
                        )}

                        {showExtraFields && (
                            <>
                                <label className="block text-sm">
                                    Company{' '}
                                    <span className="text-neutral-500">
                                        (optional)
                                    </span>
                                    <Input
                                        autoComplete="organization"
                                        maxLength={100}
                                        {...register('company')}
                                    />
                                </label>

                                <label className="block text-sm">
                                    Role{' '}
                                    <span className="text-neutral-500">
                                        (optional)
                                    </span>
                                    <Input
                                        type="text"
                                        maxLength={100}
                                        {...register('role')}
                                    />
                                </label>

                                <label className="block text-sm">
                                    Monthly LLM spend{' '}
                                    <span className="text-neutral-500">
                                        (optional)
                                    </span>
                                    <Controller
                                        control={control}
                                        name="spendBand"
                                        render={({ field }) => (
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder=" Prefer not to say" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        {SPEND_BANDS.map(
                                                            (band) => (
                                                                <SelectItem
                                                                    key={band}
                                                                    value={band}
                                                                >
                                                                    {band}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                        )}
                                    />
                                </label>
                            </>
                        )}

                        {errors.root && (
                            <p role="alert" className="text-sm text-red-700">
                                {errors.root.message}
                            </p>
                        )}

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full"
                        >
                            {isSubmitting && (
                                <Loader className="animate-spin" />
                            )}
                            Request a call
                        </Button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default LeadModal;
