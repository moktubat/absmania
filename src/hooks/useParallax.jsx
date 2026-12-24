import { useEffect, useRef } from "react";

// Moves a background layer vertically at its own speed while the page scrolls.
// Positive speed: the layer drifts down relative to the section (slow/lagging).
// Negative speed: the layer moves against the scroll (up while you scroll down).
// Every section can pass a different speed, so each one moves differently.
const useParallax = (speed = 0.2) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const section = el.parentElement;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      // Distance of the section center from the viewport center
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed]);

  return ref;
};

export default useParallax;
