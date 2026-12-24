import contact from "../../../assets/optimized/contact.webp";
import ContactForm from "../../Shared/ui/ContactForm";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";

const Contact = () => {
  return (
    <section className="page-section">
      <Reveal>
        <SectionHeading
          label="Contact Us"
          title="Welcome to AbsMania - Your Fitness Destination!"
        />
        <p className="-mt-4 mb-8 max-w-3xl text-neutral-200 md:-mt-8">
          Have questions, feedback, or inquiries? We&apos;re here to help.
          Whether you&apos;re looking for information about our gym, classes,
          trainers, or anything related to your fitness journey, our team is
          ready to assist you.
        </p>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ContactForm submitLabel="Send" />
          <img
            src={contact}
            alt=""
            loading="lazy"
            className="hidden h-[540px] w-full rounded-[48px] object-cover object-center lg:block"
          />
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
