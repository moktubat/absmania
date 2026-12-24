const Loader = ({ label = "Loading", className = "py-24" }) => (
  <div role="status" className={`flex justify-center ${className}`}>
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-brand" />
    <span className="sr-only">{label}</span>
  </div>
);

export default Loader;
