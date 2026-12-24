import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useState } from "react";
import fitnessBg from "../../../assets/fitness_bg.jpg";
import ParallaxBg from "../../Shared/ui/ParallaxBg";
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
      className="relative overflow-hidden bg-neutral-900"
    >
      {/* Background moves against the scroll, so this section feels different
          from the ones that drift down */}
      <ParallaxBg
        image={fitnessBg}
        overlay="linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6))"
        speed={-0.15}
      />
      <div className="page-section relative">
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
            // Vertical: the active slide fills the middle while the previous
            // and next ones peek ~35% above and below it, both blurred.
            // 1.7 slides per view + centeredSlides = (1 - 1/1.7) / 2 ≈ 35% peek.
            slidesPerView={vertical ? 1.7 : 1}
            centeredSlides={vertical}
            spaceBetween={vertical ? 24 : 16}
            slideToClickedSlide
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className={vertical ? "mx-auto h-[30rem] max-w-4xl" : "!pb-12"}
          >
            {testimonials.map((testimonial, i) => (
              <SwiperSlide key={testimonial._id}>
                <figure
                  className={`flex h-full flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl border-2 border-slate-200 bg-black/60 p-6 transition-all duration-500 ease-out md:flex-row md:p-8 ${vertical && activeIndex !== i
                      ? "scale-[0.94] opacity-70 blur-sm"
                      : "opacity-100 blur-0"
                    }`}
                >
                  <SmartImage
                    src={testimonial.img}
                    className="h-28 w-40 shrink-0 rounded-xl object-cover md:h-32 md:w-44"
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
