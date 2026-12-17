const OuterWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="max-w-3xl w-full mx-auto flex flex-col bg-background-minimal p-3 rounded-2xl md:my-4 my-2">
            {children}
        </div>
    );
};

export default OuterWrapper;
