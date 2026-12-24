// Shared look for "nothing here yet" and "could not load" states.
const StatusMessage = ({ icon: Icon, title, children, action }) => (
  <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/20 px-6 py-12 text-center">
    {Icon && <Icon className="text-4xl text-brand" aria-hidden="true" />}
    <p className="text-lg font-semibold text-white">{title}</p>
    {children && <p className="max-w-md text-neutral-300">{children}</p>}
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export const LoadError = ({ what, onRetry }) => (
  <StatusMessage
    title={`We couldn't load ${what}`}
    action={
      <button type="button" className="btn-ghost-brand" onClick={() => onRetry()}>
        Try again
      </button>
    }
  >
    Check your connection and try again.
  </StatusMessage>
);

export default StatusMessage;
