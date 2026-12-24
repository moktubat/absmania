import ParallaxBg from "./ParallaxBg";

const PageHero = ({ image, light, bold, children, action, overlay }) => (
  <header className="relative overflow-hidden bg-neutral-900">
    {/* Hero background drifts slowly with the scroll */}
    <ParallaxBg
      image={image}
      overlay={
        overlay || "linear-gradient(0deg, rgba(2,2,2,0.45), rgba(22,22,22,0.67))"
      }
      speed={0.25}
    />
    <div className="page-container relative py-16 md:py-24">
      <h1 className="text-white">
        <span className="hero-light pb-2">{light}</span>{" "}
        <span className="hero-bold">{bold}</span>
      </h1>
      <div className="my-6 max-w-3xl space-y-4 text-base text-white sm:text-lg md:my-8">
        {children}
      </div>
      {action}
    </div>
  </header>
);

export default PageHero;
