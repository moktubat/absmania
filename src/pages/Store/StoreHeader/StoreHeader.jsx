import { Link } from "react-router-dom";
import storeBg from "../../../assets/optimized/storeBg.webp";
import PageHero from "../../../components/Shared/ui/PageHero";

const StoreHeader = () => (
  <PageHero
    image={storeBg}
    light="epic fitness"
    bold="Essentials Await You!"
    action={
      <Link to="#products" className="btn-brand">
        Shop now!
      </Link>
    }
  >
    <p>
      Discover Top-Quality Gym Gear and Active-wear in Our Ultimate Store for
      Strength, Style, and Success!
    </p>
  </PageHero>
);

export default StoreHeader;
