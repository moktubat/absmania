import { Link } from "react-router-dom";
import { MdOutlineSpeakerNotesOff } from "react-icons/md";
import { AiOutlineFieldTime } from "react-icons/ai";
import { CgGym } from "react-icons/cg";
import { FaMobileAlt } from "react-icons/fa";
import aboutBg from "../../assets/optimized/aboutBg.webp";
import PageHero from "../../components/Shared/ui/PageHero";
import Reveal from "../../components/Shared/ui/Reveal";

const features = [
  {
    icon: MdOutlineSpeakerNotesOff,
    title: "No long-term contract",
    text: "Our popular month to month plan is offered as pay as you work-out with no long-term contract",
  },
  {
    icon: AiOutlineFieldTime,
    title: "Exercise round the clock",
    text: "Take advantage of the gym's benefits 24 hours a day, 7 days a week in each plan available",
  },
  {
    icon: CgGym,
    title: "Best equipment",
    text: "Practice on the best equipment from global brands that addresses a wide range of people",
  },
  {
    icon: FaMobileAlt,
    title: "Dedicated gym app",
    text: "App users can book space at your gym's classes, with personal trainers",
  },
];

const About = () => {
  return (
    <PageHero
      image={aboutBg}
      overlay="linear-gradient(90deg, rgba(0,0,0,0.8), rgba(0,0,0,0.35))"
      light="get more out of your"
      bold="Fitness Journey"
      action={
        <>
          <Link to="/#pricing" className="btn-brand">
            Get Started
          </Link>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="h-full">
                <div className="hover-lift group h-full rounded-xl bg-white p-6 text-black shadow-lg hover:bg-brand">
                  <Icon
                    className="text-5xl transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h2 className="pt-4 text-xl font-semibold">{title}</h2>
                  <p className="pt-2 text-neutral-800">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      }
    >
      <p>Join the community to track your progress</p>
      <p>
        When we created Gym Base, we knew we wanted to be more than just a
        simple gym. Having worked in traditional gyms in the past, we knew we
        needed to create a concept that would provide our members with the most
        effective tools for success. This meant we needed to offer a wide range
        of classes both for children and adults.
      </p>
    </PageHero>
  );
};

export default About;
