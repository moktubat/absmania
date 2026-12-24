import { useState } from "react";
import { CgGym } from "react-icons/cg";

// Many catalogue photos live on third-party sites and disappear over time;
// show a branded placeholder instead of a broken-image icon.
const SmartImage = ({ src, alt = "", className = "", ...rest }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`flex items-center justify-center bg-gradient-to-br from-neutral-800 to-ink ${className}`}
      >
        <CgGym className="text-5xl text-brand/60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`bg-neutral-800 ${className}`}
      onError={() => setFailedSrc(src)}
      {...rest}
    />
  );
};

export default SmartImage;
