const LoadingSpinner = ({ className }: { className?: string }) => {
  return (
    <div
      className={`animate-spin inline-block size-6 border-[3px] border-current border-t-transparent text-WHITE rounded-full ${className}`}
      role="status"
      aria-label="loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
