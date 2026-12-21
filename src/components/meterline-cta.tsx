import LeadModal from './lead-modal';

type Props = {
    monthlySavingCents: number;
    reportSlug: string;
};

const MeterlineCta = ({ reportSlug }: Props) => {
    return (
        <div
            aria-labelledby="meterline-cta"
            className="flex flex-col gap-3 rounded-xl bg-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
            <div>
                <h2 id="meterline-cta" className="font-medium text-blue-900">
                    Savings over $1,000 a month
                </h2>
                <p className="text-sm text-blue-800">
                    Meterline can capture more with committed capacity and
                    routing.
                </p>
            </div>

            <LeadModal
                reportId={reportSlug}
                intent="call"
                title="Talk to Meterline"
                description="Tell us a bit about your setup and we'll reach out to book a call."
                triggerLabel="Talk to Meterline"
            />
        </div>
    );
};

export default MeterlineCta;
