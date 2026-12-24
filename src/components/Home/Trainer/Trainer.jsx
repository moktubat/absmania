import { useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import useCollection from "../../../hooks/useCollection";
import trainersBg from "../../../assets/trainers_bg.webp";
import CardSkeletons from "../../Shared/ui/CardSkeletons";
import Modal from "../../Shared/ui/Modal";
import ParallaxBg from "../../Shared/ui/ParallaxBg";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";
import SmartImage from "../../Shared/ui/SmartImage";
import { LoadError } from "../../Shared/ui/StatusMessage";
import { cardCarousel } from "../../Shared/ui/carousel";

const TrainerCard = ({ trainer, onSelect }) => (
  <button
    type="button"
    onClick={onSelect}
    className="media-card h-96 w-full text-center"
  >
    <SmartImage className="h-full w-full object-cover" src={trainer.image} />
    <span className="media-card-shade" />
    <span className="absolute inset-x-0 bottom-0 block p-5">
      <span className="block text-2xl font-bold text-white">{trainer.name}</span>
      <span className="block text-lg text-brand">{trainer.profession}</span>
      <span className="media-card-more">
        <span className="block text-white">
          <span className="block pt-2">{trainer.shortBio}</span>
          <span className="block pt-2">
            Number of classes: {trainer.classesCount}
          </span>
          <span className="mt-3 inline-block rounded-full bg-neutral-900 px-4 py-2 text-sm">
            See More
          </span>
        </span>
      </span>
    </span>
  </button>
);

const Trainer = () => {
  const { data: trainers, isPending, isError, refetch } = useCollection("trainers");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const select = (trainer) => {
    setSelected(trainer);
    setOpen(true);
  };

  return (
    <section
      id="trainers"
      className="relative overflow-hidden bg-neutral-900"
    >
      {/* Fastest parallax of the page: the background races down on scroll */}
      <ParallaxBg
        image={trainersBg}
        overlay="linear-gradient(0deg, rgba(2,2,2,0.5), rgba(22,22,22,0.67))"
        speed={0.4}
      />
      <div className="page-section relative">
        <Reveal>
          <SectionHeading
            label="Trainers"
            action={
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll(!showAll)}
                className="btn-ghost-brand"
              >
                {showAll ? "Show Fewer Trainers" : "View All Trainers"}
              </button>
            }
          />
          {isPending && <CardSkeletons className="h-96" />}
          {isError && <LoadError what="the trainers" onRetry={refetch} />}
          {trainers.length > 0 &&
            (showAll ? (
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {trainers.map((trainer) => (
                  <TrainerCard
                    key={trainer._id}
                    trainer={trainer}
                    onSelect={() => select(trainer)}
                  />
                ))}
              </div>
            ) : (
              <Swiper {...cardCarousel}>
                {trainers.map((trainer) => (
                  <SwiperSlide key={trainer._id}>
                    <TrainerCard
                      trainer={trainer}
                      onSelect={() => select(trainer)}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ))}
        </Reveal>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.name}>
        {selected && (
          <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
            <SmartImage
              className="h-64 w-full rounded-xl object-cover object-top sm:h-full sm:max-h-80"
              src={selected.image}
              alt={selected.name}
            />
            <div className="space-y-4">
              <p className="text-lg text-brand">{selected.profession}</p>
              <p className="text-neutral-200">{selected.longBio}</p>
              <dl className="space-y-1 text-neutral-200">
                <div>
                  <dt className="inline text-brand">Experience: </dt>
                  <dd className="inline">{selected.experience}</dd>
                </div>
                <div>
                  <dt className="inline text-brand">Specializations: </dt>
                  <dd className="inline">{selected.specializations}</dd>
                </div>
                <div>
                  <dt className="inline text-brand">Certifications: </dt>
                  <dd className="inline">
                    {selected.qualificationsAndCertifications}
                  </dd>
                </div>
              </dl>
              <a
                href={`mailto:${selected.email}`}
                className="link-brand inline-flex items-center gap-2 break-all"
              >
                <MdEmail className="shrink-0 text-brand" aria-hidden="true" />
                {selected.email}
              </a>
              <div className="flex gap-3 text-2xl text-brand" aria-hidden="true">
                <FaFacebook />
                <FaTwitter />
                <FaInstagram />
                <FaLinkedin />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Trainer;
