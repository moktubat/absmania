import { A11y, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const autoplay = reduceMotion
  ? false
  : { delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true };

// Settings shared by the card carousels on the home page. The next card peeks
// in on phones to show that the row can be swiped.
export const cardCarousel = {
  modules: [A11y, Autoplay, Pagination],
  loop: true,
  autoplay,
  pagination: { clickable: true },
  className: "!pb-12",
  slidesPerView: 1.15,
  spaceBetween: 16,
  breakpoints: {
    640: { slidesPerView: 2, spaceBetween: 20 },
    768: { slidesPerView: 3, spaceBetween: 24 },
    1024: { slidesPerView: 4, spaceBetween: 32 },
  },
};
