'use client';

import { useState } from 'react';
import { saveLeads } from '@/action/leads';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LeadFormValues, leadSchema } from '@/schemas/lead-schema';
import { Loader } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

const ReportActions = ({ reportId }: { reportId: string }) => {
    const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [copied, setCopied] = useState(false);

    const {
        handleSubmit,
        register,
        reset,
        formState: { isSubmitting },
    } = useForm({
        resolver: zodResolver(leadSchema),
    });

    const onSubmit = async (value: LeadFormValues) => {
        const result = await saveLeads({
            ...value,
            reportId,
            intent: 'report',
        });
        setStatus(result.success ? 'sent' : 'error');
        setMessage(
            result.success
                ? 'Report sent. Check your inbox.'
                : (result.error.message ?? 'Try again.'),
        );
        reset();
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(
                `${window.location.origin}/report/${reportId}`,
            );
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setMessage('Copy failed. Copy the address bar link instead.');
            setStatus('error');
        }
    };

    return (
        <div className="space-y-2">
            <div className="flex flex-col gap-2 sm:flex-row">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-1 flex-col gap-2 sm:flex-row"
                >
                    <label className="sr-only" htmlFor="report-email">
                        Email address
                    </label>
                    <Input
                        id="report-email"
                        {...register('email')}
                        placeholder="name@company.com"
                    />
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader className="animate-spin" />}
                        Email me this report
                    </Button>
                </form>

                <Button type="button" onClick={copyLink} variant="outline">
                    {copied ? 'Copied' : 'Copy share link'}
                </Button>
            </div>

            <p
                role="status"
                className={`text-sm ${status === 'error' ? 'text-red-700' : 'text-green-700'}`}
            >
                {status !== 'idle' ? message : ''}
            </p>
        </div>
    );
};

export default ReportActions;
