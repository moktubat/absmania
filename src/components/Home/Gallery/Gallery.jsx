import gallery1 from "../../../assets/optimized/gallery1.webp";
import gallery2 from "../../../assets/optimized/gallery2.webp";
import gallery3 from "../../../assets/optimized/gallery3.webp";
import gallery4 from "../../../assets/optimized/gallery4.webp";
import gallery5 from "../../../assets/optimized/gallery5.webp";
import gallery6 from "../../../assets/optimized/gallery6.webp";
import gallery7 from "../../../assets/optimized/gallery7.webp";
import gallery8 from "../../../assets/optimized/gallery8.webp";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";

const photos = [
  { src: gallery1, span: "md:col-span-4", alt: "Woman lifting a light dumbbell in class" },
  { src: gallery2, span: "md:col-span-2", alt: "Athlete training on the gym floor" },
  { src: gallery3, span: "md:col-span-4", alt: "Battle rope training" },
  { src: gallery4, span: "md:col-span-2", alt: "Woman jumping in sportswear" },
  { src: gallery5, span: "md:col-span-2", alt: "Man resting between sets" },
  { src: gallery6, span: "md:col-span-4", alt: "Woman beside a loaded squat rack" },
  { src: gallery7, span: "md:col-span-2", alt: "Pull-ups seen from behind" },
  { src: gallery8, span: "md:col-span-4", alt: "Man curling a dumbbell" },
];

const Gallery = () => {
  return (
    <section className="page-section">
      <SectionHeading label="Gallery" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-12 lg:gap-8">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} className={photo.span} delay={(i % 4) * 80}>
            <div className="group relative h-48 overflow-hidden rounded-2xl bg-neutral-900 md:h-72 md:rounded-[32px] lg:h-80 lg:rounded-[48px]">
              <img
                src={photo.src}
                loading="lazy"
                alt={photo.alt}
                className="h-full w-full object-cover object-center transition duration-500 ease-out group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-0" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
