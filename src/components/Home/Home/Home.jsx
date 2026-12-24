import Blog from "../Blog/Blog";
import Contact from "../Contact/Contact";
import Gallery from "../Gallery/Gallery";
import Header from "../Header/Header";
import Membership from "../Membership/Membership";
import Merch from "../Merch/Merch";
import Testimonials from "../Testimonials/Testimonials";
import Trainer from "../Trainer/Trainer";
import Workout from "../Workout/Workout";

const Home = () => {
  return (
    <>
      <Header />
      <Workout />
      <Merch />
      <Gallery />
      <Trainer />
      <Membership />
      <Contact />
      <Blog />
      <Testimonials />
    </>
  );
};

export default Home;
