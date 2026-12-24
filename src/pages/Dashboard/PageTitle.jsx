const PageTitle = ({ title, children, action }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      {children && <p className="mt-2 text-neutral-300">{children}</p>}
    </div>
    {action}
  </div>
);

export default PageTitle;
