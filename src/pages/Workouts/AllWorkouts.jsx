import { Link } from "react-router-dom";
import useCollection from "../../hooks/useCollection";
import Loader from "../../components/Shared/ui/Loader";
import Reveal from "../../components/Shared/ui/Reveal";
import SmartImage from "../../components/Shared/ui/SmartImage";
import { LoadError } from "../../components/Shared/ui/StatusMessage";

const AllWorkouts = () => {
  const { data: allWorkOuts, isPending, isError, refetch } =
    useCollection("workouts");

  return (
    <div className="page-section space-y-16 lg:space-y-28">
      {isPending && <Loader />}
      {isError && <LoadError what="the programs" onRetry={refetch} />}
      {allWorkOuts.map((workout) => (
        <Reveal key={workout._id}>
          <article className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-12 lg:gap-16">
            <Link
              to={`/workout/${workout._id}`}
              tabIndex={-1}
              aria-hidden="true"
              className="group block overflow-hidden rounded-2xl"
            >
              <SmartImage
                className="h-72 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 sm:h-96 md:h-[444px]"
                src={workout.image}
              />
            </Link>
            <div>
              <h2 className="text-4xl font-bold text-brand lg:text-5xl">
                {workout.name}
              </h2>
              <p className="my-4 text-neutral-300">{workout.description}</p>
              <p className="my-4 text-brand">
                Duration:{" "}
                <span className="text-neutral-300">{workout.duration}</span>
              </p>
              <p className="my-4 text-brand">
                Safety Guidelines:{" "}
                <span className="text-neutral-300">
                  {workout.safetyGuidelines}
                </span>
              </p>
              <Link
                to={`/workout/${workout._id}`}
                aria-label={`View more details about ${workout.name}`}
                className="btn-brand mt-2"
              >
                View More Details
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
};

export default AllWorkouts;
