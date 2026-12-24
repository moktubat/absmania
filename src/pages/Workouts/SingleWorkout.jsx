import { useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { FaChevronDown, FaChevronLeft } from "react-icons/fa6";
import gallery1 from "../../assets/optimized/gallery1.webp";
import gallery2 from "../../assets/optimized/gallery2.webp";
import gallery3 from "../../assets/optimized/gallery3.webp";
import gallery4 from "../../assets/optimized/gallery4.webp";
import gallery5 from "../../assets/optimized/gallery5.webp";
import gallery6 from "../../assets/optimized/gallery6.webp";
import Avatar from "../../components/Shared/ui/Avatar";
import Reveal from "../../components/Shared/ui/Reveal";
import SmartImage from "../../components/Shared/ui/SmartImage";

const subProgramPhotos = [gallery3, gallery6, gallery1, gallery2, gallery4, gallery5];

const Faq = ({ faq, id }) => {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-white/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold text-white transition-colors hover:text-brand"
        >
          {faq.question}
          <FaChevronDown
            aria-hidden="true"
            className={`shrink-0 text-brand transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={id}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mb-4 border-l-2 border-brand pl-4 text-neutral-200">
            {faq.answer}
          </p>
        </div>
      </div>
    </li>
  );
};

const DetailList = ({ title, items }) => (
  <div>
    <h2 className="mb-2 text-lg font-semibold text-brand">{title}</h2>
    <ul className="list-disc space-y-1 pl-5 text-white marker:text-brand">
      {[items].flat().map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

// Shows a workout program, or one of its sub programs (same shape + parent).
const SingleWorkout = () => {
  const workout = useLoaderData();
  const {
    parent,
    benefits = [],
    equipments = [],
    faqs = [],
    instructors = [],
    subPrograms = [],
  } = workout;

  return (
    <div className="page-section">
      <Link
        to={parent ? `/workout/${parent._id}` : "/workouts"}
        className="link-brand mb-8 inline-flex items-center gap-2 text-neutral-200 no-underline"
      >
        <FaChevronLeft aria-hidden="true" className="text-sm" />
        {parent ? parent.name : "All programs"}
      </Link>

      <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr] md:gap-12 lg:gap-16">
        <SmartImage
          className="h-80 w-full rounded-2xl object-cover object-top sm:h-96 md:h-[544px]"
          src={parent ? parent.image : workout.image}
        />
        <div>
          <h1 className="text-4xl font-bold text-brand lg:text-5xl">
            {workout.name}
          </h1>
          <p className="my-5 text-white">{workout.description}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            <DetailList title="Benefits:" items={benefits} />
            <DetailList title="Equipments:" items={equipments} />
          </div>
          <p className="my-5 text-brand">
            Duration: <span className="text-white">{workout.duration}</span>
          </p>
          <p className="my-5 text-brand">
            Safety Guidelines:{" "}
            <span className="text-white">
              {[workout.safetyGuidelines].flat().join(" ")}
            </span>
          </p>
          <Link
            to={`/dashboard/activity?program=${encodeURIComponent(
              parent ? parent.name : workout.name
            )}`}
            className="btn-brand"
          >
            Log a workout
          </Link>
        </div>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        {faqs.length > 0 && (
          <section>
            <h2 className="section-label mb-2">FAQ</h2>
            <ul>
              {faqs.map((faq, index) => (
                <Faq key={faq.question} faq={faq} id={`faq-${index}`} />
              ))}
            </ul>
          </section>
        )}
        {instructors.length > 0 && (
          <section>
            <h2 className="section-label mb-5">Instructors</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {instructors.map((instructor) => (
                <li
                  key={instructor.name}
                  className="panel flex items-center gap-4 text-lg text-white"
                >
                  <Avatar name={instructor.name} className="h-14 w-14" />
                  {instructor.name}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {subPrograms.length > 0 && (
        <section className="mt-16 lg:mt-20">
          <h2 className="mb-8 text-3xl font-bold text-brand sm:text-4xl">
            Sub Program
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subPrograms.map((subProgram, index) => (
              <Reveal
                key={subProgram.name}
                delay={(index % 3) * 80}
                className="h-full"
              >
                <article className="hover-lift group flex h-full flex-col rounded-xl border border-white/10 bg-neutral-900/70 p-3">
                  <div className="overflow-hidden rounded-lg">
                    <img
                      className="h-[190px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      src={subProgramPhotos[index % subProgramPhotos.length]}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-1 pt-4">
                    <h3 className="text-xl font-bold text-white">
                      {subProgram.name}
                    </h3>
                    <p className="mb-5 mt-3 line-clamp-3 text-neutral-200">
                      {subProgram.description}
                    </p>
                    <Link
                      to={`/workout/${workout._id}/program/${index}`}
                      aria-label={`View details of ${subProgram.name}`}
                      className="btn-brand mt-auto w-full"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SingleWorkout;
