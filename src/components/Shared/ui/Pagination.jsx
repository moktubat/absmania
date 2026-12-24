const base =
  "min-h-[2.5rem] min-w-[2.5rem] rounded-md px-3 font-medium transition duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-40";
const idle = "border border-white/30 text-white hover:border-brand hover:text-brand";

const Pagination = ({ page, totalPages, onChange, label }) => {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={label}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        className={`${base} ${idle}`}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          className={`${base} ${number === page ? "bg-brand text-black" : idle}`}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        className={`${base} ${idle}`}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
