import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import useCollection from "../../../hooks/useCollection";
import CardSkeletons from "../../Shared/ui/CardSkeletons";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";
import SmartImage from "../../Shared/ui/SmartImage";
import { LoadError } from "../../Shared/ui/StatusMessage";
import { cardCarousel } from "../../Shared/ui/carousel";

const Workout = () => {
  const { data: workOuts, isPending, isError, refetch } = useCollection("workouts");

  return (
    <section className="page-section">
      <Reveal>
        <SectionHeading
          label="Workout Programs"
          action={
            <Link to="/workouts" className="btn-ghost-brand">
              View All Programs
            </Link>
          }
        />
        {isPending && <CardSkeletons className="h-[430px]" />}
        {isError && <LoadError what="the programs" onRetry={refetch} />}
        {workOuts.length > 0 && (
          <Swiper {...cardCarousel}>
            {workOuts.map((workOut) => (
              <SwiperSlide key={workOut._id} className="text-center">
                <Link
                  to={`/workout/${workOut._id}`}
                  tabIndex={-1}
                  className="media-card h-[380px] md:h-[430px]"
                >
                  <SmartImage
                    className="h-full w-full object-cover"
                    src={workOut.image}
                    alt=""
                  />
                  <div className="media-card-shade" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-2xl font-semibold text-white">
                      {workOut.name}
                    </h3>
                    <div className="media-card-more">
                      <p>
                        <span className="block pt-3 text-white">
                          {workOut.safetyGuidelines}
                        </span>
                      </p>
                    </div>
                  </div>
                </Link>
                <Link
                  to={`/workout/${workOut._id}`}
                  aria-label={`Start ${workOut.name} today`}
                  className="btn-ghost-brand mt-6"
                >
                  Start Today
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </Reveal>
    </section>
  );
};

export default Workout;
