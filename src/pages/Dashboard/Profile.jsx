import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../provider/AuthProvider";
import { authMessage } from "../../api/authMessage";
import { imageUpload } from "../../api/utils";
import Avatar from "../../components/Shared/ui/Avatar";
import { Field } from "../../components/Shared/ui/Field";
import PageTitle from "./PageTitle";

const Profile = () => {
  const { user, updateUserProfile, resetPassword } = useContext(AuthContext);
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: user.displayName || "" } });

  const onSubmit = async ({ name, photo }) => {
    try {
      const image = photo?.[0] ? await imageUpload(photo[0]) : user.photoURL;
      await updateUserProfile(name.trim(), image);
      resetField("photo");
      toast.success("Profile saved");
    } catch (error) {
      toast.error(authMessage(error));
    }
  };

  const handleResetPassword = async () => {
    setSending(true);
    try {
      await resetPassword(user.email);
      toast.success("Check your email for a reset link.");
    } catch (error) {
      toast.error(authMessage(error));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageTitle title="Profile">Keep your account details up to date.</PageTitle>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[3fr_2fr]">
        <section className="panel">
          <div className="mb-6 flex items-center gap-4">
            <Avatar
              src={user.photoURL}
              name={user.displayName || user.email}
              className="h-20 w-20 text-2xl"
            />
            <div className="min-w-0">
              <p className="truncate text-xl font-semibold text-white">
                {user.displayName || "Member"}
              </p>
              <p className="truncate text-neutral-400">{user.email}</p>
            </div>
          </div>
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
            <Field
              label="Name"
              autoComplete="name"
              error={errors.name?.message}
              {...register("name", {
                validate: (value) => value.trim() !== "" || "Enter your name",
              })}
            />
            <Field
              label="New profile photo (optional)"
              type="file"
              accept="image/*"
              {...register("photo")}
            />
            <button type="submit" disabled={isSubmitting} className="btn-brand sm:w-48">
              {isSubmitting ? "Saving..." : "Save changes"}
            </button>
          </form>
        </section>
        <section className="panel">
          <h2 className="text-lg font-semibold text-white">Password</h2>
          <p className="my-3 text-neutral-300">
            We&apos;ll email you a link to choose a new password.
          </p>
          <button
            type="button"
            disabled={sending}
            onClick={handleResetPassword}
            className="btn-ghost-brand"
          >
            {sending ? "Sending..." : "Send reset link"}
          </button>
        </section>
      </div>
    </>
  );
};

export default Profile;
