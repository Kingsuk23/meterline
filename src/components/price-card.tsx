import { cn } from 'cn';

interface PriceCardProps {
    price: string;
    hint: string;
    variant?: 'default' | 'highlight';
    className?: string;
}

const PriceCard = ({
    price,
    hint,
    variant = 'default',
    className,
}: PriceCardProps) => {
    return (
        <div
            className={cn(
                'w-full min-w-0 flex-1 rounded-xl border p-4 sm:p-5',
                variant === 'default' &&
                    'border-neutral-200 bg-white text-neutral-900',
                variant === 'highlight' &&
                    'border-emerald-200 bg-emerald-50 text-emerald-800',
                className,
            )}
        >
            <p
                className={cn(
                    'text-sm',
                    variant === 'default'
                        ? 'text-neutral-500'
                        : 'text-emerald-700',
                )}
            >
                {hint}
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                {price}
            </p>
        </div>
    );
};

export default PriceCard;
