import { cn } from 'cn';

const InnerWrapper = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div
            className={cn(
                'bg-card shadow-md border border-border rounded-xl p-4',
                className,
            )}
        >
            {children}
        </div>
    );
};

export default InnerWrapper;
