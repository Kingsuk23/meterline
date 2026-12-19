import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { AlertCircle } from 'lucide-react';

const ReusedTooltip = ({ tooltipText }: { tooltipText: string }) => {
    return (
        <Tooltip>
            <TooltipTrigger>
                <AlertCircle size={14} fill="#000000" stroke="#ffffff" />
            </TooltipTrigger>
            <TooltipContent>
                <p>{tooltipText}</p>
            </TooltipContent>
        </Tooltip>
    );
};

export default ReusedTooltip;
