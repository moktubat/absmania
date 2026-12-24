const SectionHeading = ({ label, title, action }) => (
  <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 md:mb-12">
    <div>
      <h2 className="section-label">{`///${label}`}</h2>
      {title && <p className="section-title mt-3">{title}</p>}
    </div>
    {action}
  </div>
);

export default SectionHeading;
