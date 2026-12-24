import { Link } from "react-router-dom";
import { FaArrowUp, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import NewsletterForm from "../ui/NewsletterForm";
import SmartImage from "../ui/SmartImage";

const linkClass =
  "inline-block py-1.5 text-base transition-colors duration-200 hover:text-brand";

const Footer = () => {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="page-container py-12 md:py-16">
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <h2 className="text-2xl font-bold">Subscribe Newsletter</h2>
            <p className="mt-2 italic text-neutral-200">
              Subscribe your email to get latest updates.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <SmartImage
                className="h-[50px] w-[50px] !bg-transparent object-contain"
                src="https://media.tenor.com/2JOBy0LSoX8AAAAi/toto-gym.gif"
              />
              <p className="text-2xl font-bold text-brand">absMania</p>
            </div>
            <p className="max-w-sm text-neutral-200">
              At AbsMania, we&apos;re dedicated to helping you achieve your
              fitness goals and maintaining a healthy lifestyle. Our experienced
              trainers and state-of-the-art equipment are here to support you.
              <br />
              <br />
              Stay strong, stay motivated, and let&apos;s embark on this fitness
              journey together at AbsMania.
            </p>
          </div>
          <nav aria-label="Footer">
            <h3 className="mb-3 text-xl font-bold">Menu</h3>
            <ul>
              <li><Link to="/" className={linkClass}>Home</Link></li>
              <li><Link to="/workouts" className={linkClass}>FAQ</Link></li>
              <li><Link to="/#testimonials" className={linkClass}>Testimonials</Link></li>
              <li><Link to="/#trainers" className={linkClass}>Our Team</Link></li>
            </ul>
          </nav>
          <div>
            <h3 className="mb-3 text-xl font-bold">Address</h3>
            <address className="not-italic">
              <p className="mb-1.5">
                P.O. Box 152 Lakewood, <br /> NJ 08701 New York
              </p>
              <a href="mailto:absmania@support.com" className={linkClass}>
                absmania@support.com
              </a>
              <br />
              <a href="tel:+0112345678900" className={linkClass}>
                +01 123 456 789 00
              </a>
              <br />
              <Link to="/contact" className={linkClass}>Get in touch</Link>
            </address>
          </div>
          <div>
            <h3 className="mb-3 text-xl font-bold">Legal</h3>
            <ul className="text-neutral-300">
              <li className="py-1.5">Terms of use</li>
              <li className="py-1.5">Privacy policy</li>
              <li className="py-1.5">Cookie policy</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-white/10 pt-8">
          <div>
            <div className="mb-3 flex gap-4 text-2xl text-brand" aria-hidden="true">
              <FaTwitter />
              <FaYoutube />
              <FaFacebookF />
            </div>
            <p className="text-sm text-neutral-300">
              Copyright © 2023 - All right reserved by absMania Ltd
            </p>
          </div>
          <button
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            className="btn-brand group shrink-0 text-xl"
          >
            <FaArrowUp
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
