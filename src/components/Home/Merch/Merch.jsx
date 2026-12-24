import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";
import { cardCarousel } from "../../Shared/ui/carousel";

import bag from "../../../assets/optimized/bag.webp";
import pant from "../../../assets/pant.jpg";
import bottle from "../../../assets/bottle.webp";
import tshirt from "../../../assets/tshirt.jpg";
import hoodie from "../../../assets/optimized/hoodie.webp";
import supplement from "../../../assets/supplement.jpg";
import equipment from "../../../assets/equipment.jpg";
import gymcouple from "../../../assets/gymcouple.jpg";

const products = [
  { slug: "bags", image: bag, category: "Bags" },
  { slug: "pants", image: pant, category: "Pants" },
  { slug: "bottles", image: bottle, category: "Bottles" },
  { slug: "tshirts", image: tshirt, category: "T-shirts" },
  { slug: "hoodies", image: hoodie, category: "Hoodies" },
  { slug: "supplements", image: supplement, category: "Supplements" },
  { slug: "equipments", image: equipment, category: "Equipments" },
  { slug: "gymwears", image: gymcouple, category: "Gym Wear" },
];

const Merch = () => {
  return (
    <section className="page-section">
      <Reveal>
        <SectionHeading
          label="Get Our Merch"
          action={
            <Link to="/store" className="btn-ghost-brand">
              View All Products
            </Link>
          }
        />
        <Swiper {...cardCarousel}>
          {products.map((product) => (
            <SwiperSlide key={product.slug}>
              <Link
                to={`/store?category=${product.slug}`}
                className="media-card h-[324px]"
              >
                <img
                  className="h-full w-full object-cover"
                  src={product.image}
                  alt=""
                  loading="lazy"
                />
                <div className="media-card-shade" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <h3 className="text-2xl font-semibold text-white">
                    {product.category}
                  </h3>
                  <div className="media-card-more">
                    <p>
                      <span className="mt-3 inline-block rounded-lg border border-brand px-5 py-2 font-semibold text-white">
                        View More
                      </span>
                    </p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
};

export default Merch;
