import useParallax from "../../../hooks/useParallax";

// Fixed-attachment backgrounds (background-attachment: fixed) look static and
// are broken on iOS. This renders the background as its own layer inside a
// `relative overflow-hidden` section and translates it at `speed` on scroll.
// The layer is oversized (30% taller top and bottom) so the movement never
// reveals an edge.
const ParallaxBg = ({ image, overlay, speed = 0.2, className = "" }) => {
  const ref = useParallax(speed);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-x-0 -top-[30%] -bottom-[30%] bg-cover bg-center will-change-transform ${className}`}
      style={{ backgroundImage: `${overlay}, url(${image})` }}
    />
  );
};

export default ParallaxBg;
