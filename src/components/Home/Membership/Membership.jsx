import { Tab } from "@headlessui/react";
import { Link } from "react-router-dom";
import { FaCircleCheck } from "react-icons/fa6";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";

const plans = {
  Monthly: [
    {
      id: 1,
      title: "Basic Package",
      price: 25,
      packInclude: [
        "Unlimited Gym Access",
        "2x Fitness Consultant",
        "Nutrition Tracking",
        "1x Free Supplement",
        "3 Days per week",
        "Personal Trainer",
      ],
    },
    {
      id: 2,
      title: "Mid Package",
      price: 55,
      packInclude: [
        "Unlimited Gym Access",
        "4x Fitness Consultant",
        "Nutrition Tracking",
        "3x Free Supplement",
        "5 Days per week",
        "Personal Trainer",
      ],
    },
    {
      id: 3,
      title: "Pro Package",
      price: 75,
      packInclude: [
        "Unlimited Gym Access",
        "7x Fitness Consultant",
        "Nutrition Tracking",
        "5x Free Supplement",
        "Gym Card",
        "Personal Trainer",
      ],
    },
    {
      id: 4,
      title: "Athlete Package",
      price: 105,
      packInclude: [
        "Unlimited Gym Access",
        "7x Fitness Consultant",
        "All Training Program",
        "Free Fitness Consultant",
        "Free Supplement",
        "Gym Card",
      ],
    },
  ],
  Annually: [
    {
      id: 1,
      title: "Basic Package",
      price: 250,
      packInclude: [
        "Unlimited Gym Access",
        "2x Fitness Consultant",
        "Nutrition Tracking",
        "1x Free Supplement",
        "3 Days per week",
        "Personal Trainer",
      ],
    },
    {
      id: 2,
      title: "Mid Package",
      price: 650,
      packInclude: [
        "Unlimited Gym Access",
        "4x Fitness Consultant",
        "Nutrition Tracking",
        "3x Free Supplement",
        "5 Days per week",
        "Personal Trainer",
      ],
    },
    {
      id: 3,
      title: "Pro Package",
      price: 825,
      packInclude: [
        "Unlimited Gym Access",
        "7x Fitness Consultant",
        "Nutrition Tracking",
        "5x Free Supplement",
        "Gym Card",
        "Personal Trainer",
      ],
    },
    {
      id: 4,
      title: "Athlete Package",
      price: 1150,
      packInclude: [
        "Unlimited Gym Access",
        "7x Fitness Consultant",
        "All Training Program",
        "Free Fitness Consultant",
        "Free Supplement",
        "Gym Card",
      ],
    },
  ],
};

const billing = { Monthly: "per month", Annually: "per year, billed annually" };

const Membership = () => {
  return (
    <section id="pricing" className="page-section">
      <Reveal>
        <SectionHeading label="Pricing" title="Choose your best plan!" />
        <Tab.Group>
          <Tab.List className="mx-auto flex max-w-md gap-1 rounded-xl border border-white/10 bg-neutral-900 p-1">
            {Object.keys(plans).map((period) => (
              <Tab
                key={period}
                className={({ selected }) =>
                  `min-h-[2.75rem] w-full rounded-lg font-medium transition duration-200 ${
                    selected
                      ? "bg-brand text-black"
                      : "text-white hover:bg-white/10"
                  }`
                }
              >
                {period}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-8">
            {Object.entries(plans).map(([period, packages]) => (
              <Tab.Panel
                key={period}
                className="page-enter grid gap-5 rounded-xl sm:grid-cols-2 lg:grid-cols-4"
              >
                {packages.map((pack) => {
                  const isBest = pack.title === "Mid Package";
                  return (
                    <div
                      key={pack.id}
                      className={`hover-lift group relative flex flex-col rounded-2xl border bg-neutral-900/70 p-6 text-white hover:border-brand hover:bg-brand hover:text-black ${
                        isBest ? "border-brand" : "border-white/10"
                      }`}
                    >
                      {isBest && (
                        <p className="absolute -top-3.5 right-5 rounded-full border border-black bg-brand px-3 py-1 text-sm font-semibold text-black">
                          Best Package
                        </p>
                      )}
                      <h3 className="text-2xl font-bold">{pack.title}</h3>
                      <p className="mt-2 text-5xl font-bold xl:text-6xl">
                        ${pack.price}
                      </p>
                      <p className="mt-3">{billing[period]}</p>
                      <ul className="mb-8 mt-5 flex-1 space-y-2.5">
                        {pack.packInclude.map((feature) => (
                          <li key={feature} className="flex gap-2.5">
                            <FaCircleCheck
                              className="mt-1 shrink-0 text-brand transition-colors duration-300 group-hover:text-black"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/contact?plan=${encodeURIComponent(
                          `${pack.title} (${period})`
                        )}#note`}
                        className="btn-ghost-brand w-full group-hover:border-black group-hover:hover:bg-neutral-800 group-hover:hover:text-white"
                      >
                        Get {pack.title}
                      </Link>
                    </div>
                  );
                })}
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </Reveal>
    </section>
  );
};

export default Membership;
