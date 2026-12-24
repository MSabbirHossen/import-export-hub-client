// Loading, error and empty states shared by every page.
export function Spinner({ label = "Loading" }) {
  return (
    <div className="wrap page" role="status">
      <span className="sr-only">{label}</span>
      <div className="skeleton h-9 w-64 max-w-full" />
      <div className="skeleton mt-8 h-24" />
      <div className="skeleton mt-3 h-24" />
      <div className="skeleton mt-3 h-24" />
    </div>
  );
}

export function RowsSkeleton({ rows = 4 }) {
  return (
    <div role="status" className="space-y-3">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton h-28" />
      ))}
    </div>
  );
}

export function ErrorNote({ error, onRetry }) {
  return (
    <div role="alert" className="panel border-l-4 border-l-danger p-5">
      <p>{error.message}</p>
      {onRetry && (
        <button type="button" className="btn btn-quiet mt-4" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="border-y border-line py-12">
      <h2 className="text-xl">{title}</h2>
      <p className="mt-2 max-w-prose text-muted">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
