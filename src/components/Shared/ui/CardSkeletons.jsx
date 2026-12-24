const CardSkeletons = ({ count = 4, className = "h-80" }) => (
  <div
    role="status"
    aria-label="Loading"
    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
  >
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className={`animate-pulse rounded-xl bg-neutral-900 ${className} ${
          i > 0 ? "hidden sm:block" : ""
        } ${i > 1 ? "sm:hidden lg:block" : ""}`}
      />
    ))}
  </div>
);

export default CardSkeletons;
