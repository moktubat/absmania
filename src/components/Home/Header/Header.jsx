import { Link } from "react-router-dom";
import banner from "../../../assets/optimized/banner.webp";

const Header = () => {
  return (
    <header className="page-container py-8 md:py-12 lg:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <img
          src={banner}
          alt="Rows of equipment in the AbsMania gym"
          className="aspect-[4/3] w-full rounded-xl object-cover lg:order-2"
        />
        <div>
          <h1 className="text-white">
            <span className="hero-light">make your</span>{" "}
            <span className="hero-bold">BODY SHAPE</span>
          </h1>
          <p className="max-w-xl py-6 text-base text-white sm:text-lg md:py-8">
            As a multi-faceted fitness and health company which is encompassed
            by the talents of many diversely skilled professionals, we have
            sought to establish a set of mutually agreed core values to help
            underpin the success of our overall mission and ensuing philosophy.
          </p>
          <Link to="/#pricing" className="btn-brand">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
