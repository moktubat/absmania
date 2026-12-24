import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { subscribeNewsletter } from "../../../api/fetch";

const NewsletterForm = ({ stacked = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = async ({ email }) => {
    try {
      const data = await subscribeNewsletter(email);
      toast.success(
        data.insertedId ? "You're subscribed." : "You're already subscribed."
      );
      reset();
    } catch {
      toast.error("We couldn't subscribe you. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex w-full ${
        stacked
          ? "flex-col"
          : "max-w-3xl rounded-full transition-shadow duration-200 focus-within:ring-2 focus-within:ring-brand/40"
      }`}
    >
      <input
        type="email"
        required
        autoComplete="email"
        aria-label="Email address for the newsletter"
        placeholder={stacked ? "Your email address" : "Your Email..."}
        className={`min-w-0 flex-1 border-brand bg-black text-base text-white placeholder:text-neutral-400 focus:outline-none ${
          stacked
            ? "rounded-t border p-3 focus:ring-2 focus:ring-inset focus:ring-brand/40"
            : "rounded-s-full border-4 py-2 pl-5"
        }`}
        {...register("email")}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className={`bg-brand font-semibold text-black transition duration-200 hover:bg-yellow-200 disabled:opacity-60 ${
          stacked
            ? "rounded-b px-4 py-3 tracking-wide"
            : "rounded-e-full px-4 py-3 text-sm uppercase sm:px-6 sm:text-base"
        }`}
      >
        Subscribe
      </button>
    </form>
  );
};

export default NewsletterForm;
