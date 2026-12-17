const InnerWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="bg-background border border-muted rounded-md p-3">
            {children}
        </div>
    );
};

export default InnerWrapper;
