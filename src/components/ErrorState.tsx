type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = "Oops! Something went wrong.",
  message = "The recipe database may be temporarily unavailable. Please wait a moment and try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
        <div className="mb-4 text-4xl">⚠️</div>

        <h3 className="mb-3 text-xl font-semibold text-red-700">{title}</h3>

        <p className="mb-6 text-sm text-red-600">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
