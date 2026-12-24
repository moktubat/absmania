import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useState } from "react";
import fitnessBg from "../../../assets/fitness_bg.jpg";
import useCollection from "../../../hooks/useCollection";
import useMediaQuery from "../../../hooks/useMediaQuery";
import Loader from "../../Shared/ui/Loader";
import SectionHeading from "../../Shared/ui/SectionHeading";
import SmartImage from "../../Shared/ui/SmartImage";
import { LoadError } from "../../Shared/ui/StatusMessage";
import { autoplay } from "../../Shared/ui/carousel";

const Testimonials = () => {
  const { data: testimonials, isPending, isError, refetch } =
    useCollection("testimonials");
  const [activeIndex, setActiveIndex] = useState(0);
  // Vertical on wide screens; on phones a vertical slider would trap scrolling
  const vertical = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="testimonials"
      className="bg-parallax bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${fitnessBg})`,
      }}
    >
      <div className="page-section">
        <SectionHeading label="Testimonials" title="Our Client Reviews" />
        {isPending && <Loader />}
        {isError && <LoadError what="the reviews" onRetry={refetch} />}
        {testimonials.length > 0 && (
          <Swiper
            key={vertical ? "vertical" : "horizontal"}
            direction={vertical ? "vertical" : "horizontal"}
            modules={[A11y, Autoplay, Pagination]}
            autoplay={autoplay && { ...autoplay, delay: 4000 }}
            pagination={{ clickable: true }}
            loop
            spaceBetween={vertical ? 32 : 16}
            slidesPerView={vertical ? 1.6 : 1}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className={vertical ? "h-[30rem] max-w-4xl" : "!pb-12"}
          >
            {testimonials.map((testimonial, i) => (
              <SwiperSlide key={testimonial._id} className="!h-auto md:!h-full">
                <figure
                  className={`flex h-full flex-col items-center justify-center gap-6 rounded-2xl border-2 border-slate-200 bg-black/60 p-6 transition duration-500 md:mx-8 md:flex-row md:p-8 ${
                    vertical && activeIndex !== i ? "scale-75 blur-sm" : ""
                  }`}
                >
                  <SmartImage
                    src={testimonial.img}
                    className="h-32 w-44 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <blockquote className="text-white">
                      {testimonial.review}
                    </blockquote>
                    <Rating
                      className="py-3"
                      style={{ maxWidth: 100 }}
                      value={testimonial.rate}
                      readOnly
                    />
                    <figcaption>
                      <p className="text-xl font-medium text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-neutral-200">{testimonial.profession}</p>
                    </figcaption>
                  </div>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
