import { useSearchParams } from "react-router-dom";
import { FiMail } from "react-icons/fi";
import { FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import fitness from "../../assets/fitness.png";
import nutrition from "../../assets/nutrition.png";
import equipment from "../../assets/equipment.png";
import membership from "../../assets/membership.png";
import ContactForm from "../../components/Shared/ui/ContactForm";
import Reveal from "../../components/Shared/ui/Reveal";

const services = [
  {
    icon: fitness,
    title: "Fitness Guidance",
    text: "Get customized workout plans and guidance from certified trainers to reach your fitness goals effectively and efficiently.",
  },
  {
    icon: nutrition,
    title: "Nutritional Support",
    text: "Access personalized meal plans and nutrition expertise from specialists to optimize your health and fitness journey.",
  },
  {
    icon: equipment,
    title: "Equipment Facilities",
    text: "Learn safe and efficient equipment use with expert guidance to enhance your exercise routines and achieve better results.",
  },
  {
    icon: membership,
    title: "Membership Programs",
    text: "Discover the perfect membership option tailored to your fitness needs with our professional assistance and support.",
  },
];

const details = [
  {
    icon: FaMapMarkerAlt,
    title: "Our Address",
    content: (
      <>
        P.O. Box 152 Lakewood,
        <br />
        NJ 08701 New York
      </>
    ),
  },
  {
    icon: FiMail,
    title: "Send Us an Email",
    content: (
      <a href="mailto:absmania@support.com" className="link-brand">
        absmania@support.com
      </a>
    ),
  },
  {
    icon: FaPhone,
    title: "Call Us",
    content: (
      <a href="tel:+0112345678900" className="link-brand">
        +01 123 456 789 00
      </a>
    ),
  },
];

const heading =
  "text-2xl font-semibold capitalize text-brand md:text-3xl xl:text-4xl xl:font-bold";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan");
  const order = searchParams.get("order");
  const message = plan
    ? `Hi, I'd like to join with the ${plan}.`
    : order
    ? `Hi, I'd like to order:\n${order}`
    : "";

  return (
    <div className="page-section space-y-16 lg:space-y-20">
      <section>
        <h1 className={heading}>Hi, How Can I Help You?</h1>
        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 80} className="h-full">
              <div className="group relative h-full transition-transform duration-300 ease-out hover:-translate-y-1">
                <div className="choose-outside h-full">
                  <div className="choose-inside h-full rounded-lg px-6 pb-10 pt-16">
                    <h2 className="text-xl font-bold text-brand">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-white">{service.text}</p>
                  </div>
                </div>
                <div className="absolute -top-8 left-5 flex h-[72px] w-20 items-center justify-center rounded-br-[50%] border-2 border-brand bg-black p-4">
                  <img
                    src={service.icon}
                    alt=""
                    className="max-h-full transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>Contact Us</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {details.map(({ icon: Icon, title, content }) => (
            <div
              key={title}
              className="hover-lift group flex flex-col items-center gap-3 rounded-xl border border-brand/70 bg-black px-4 py-10 text-center hover:border-brand"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand transition-transform duration-300 group-hover:scale-110">
                <Icon className="text-2xl text-black" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-white">{content}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="note">
        <h2 className={`${heading} mb-8`}>Send Us a Note</h2>
        <ContactForm
          key={message}
          submitLabel="Send us note"
          twoColumns
          message={message}
        />
      </section>

      <iframe
        title="Map to AbsMania"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14602.254272231177!2d90.3654215!3d23.7985508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c105f81691d5%3A0x4aa9bd97de918f7b!2sSher-E-Bangla%20National%20Cricket%20Stadium!5e0!3m2!1sen!2sbd!4v1692264084969!5m2!1sen!2sbd"
        className="h-[50vh] w-full rounded-2xl border-0 bg-neutral-900 md:h-[65vh] md:rounded-[48px]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default Contact;
