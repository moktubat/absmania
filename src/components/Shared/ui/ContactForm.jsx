import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { sendNotes } from "../../../api/fetch";
import { Field } from "./Field";

const ContactForm = ({ submitLabel, twoColumns = false, message = "" }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { message } });

  const onSubmit = async (contactInfo) => {
    try {
      await sendNotes(contactInfo);
      toast.success("Message sent. We'll get back to you soon.");
      reset({ name: "", phone: "", email: "", message: "" });
    } catch {
      toast.error("Your message wasn't sent. Please try again.");
    }
  };

  const wide = twoColumns ? "md:col-span-2" : "";

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={`grid grid-cols-1 gap-5 ${twoColumns ? "md:grid-cols-2" : ""}`}
    >
      <Field
        label="Full name"
        autoComplete="name"
        placeholder="Enter Your Full Name"
        error={errors.name?.message}
        {...register("name", { required: "Enter your name" })}
      />
      <Field
        label="Phone number"
        type="tel"
        autoComplete="tel"
        placeholder="Enter Your Phone Number"
        error={errors.phone?.message}
        {...register("phone", { required: "Enter your phone number" })}
      />
      <Field
        className={wide}
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="Enter Your Email"
        error={errors.email?.message}
        {...register("email", {
          required: "Enter your email",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Enter an email like name@example.com",
          },
        })}
      />
      <Field
        className={wide}
        as="textarea"
        rows="6"
        label="Message"
        placeholder="Enter your message..."
        error={errors.message?.message}
        {...register("message", { required: "Enter a message" })}
      />
      <div className={`${wide} ${twoColumns ? "flex justify-center" : ""}`}>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`btn-brand w-full md:rounded-[48px] ${
            twoColumns ? "md:w-1/3" : ""
          }`}
        >
          {isSubmitting ? "Sending..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
