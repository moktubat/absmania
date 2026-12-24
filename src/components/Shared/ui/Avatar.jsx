import { useState } from "react";

const Avatar = ({ src, name = "", className = "h-10 w-10" }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const shape = `shrink-0 rounded-full object-cover ${className}`;

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        className={shape}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center bg-brand text-sm font-semibold text-black ${shape}`}
    >
      {initials || "?"}
    </span>
  );
};

export default Avatar;
