import { Link } from "react-router-dom";
import workOutBg from "../../../assets/optimized/workOutBg.webp";
import PageHero from "../../../components/Shared/ui/PageHero";

const WorkoutHeader = () => (
  <PageHero
    image={workOutBg}
    light="workout"
    bold="With Us"
    action={
      <Link to="/register" className="btn-brand">
        Join with us!
      </Link>
    }
  >
    <p>
      A huge selection of health and fitness content, healthy recipes and
      transformation stories to help you get fit and stay fit!
    </p>
  </PageHero>
);

export default WorkoutHeader;
