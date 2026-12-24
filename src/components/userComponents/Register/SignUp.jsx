import { useForm } from "react-hook-form";
import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../../../provider/AuthProvider";
import { imageUpload } from "../../../api/utils";
import { saveUser } from "../../../api/auth";
import { authMessage } from "../../../api/authMessage";
import { Field, PasswordField } from "../../Shared/ui/Field";
import AuthLayout from "../AuthLayout";

const Register = () => {
  const { createUser, updateUserProfile, setLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await createUser(data.email, data.password);
      // The account exists from here on, so a failing photo upload must not
      // look like a failed sign-up. A photo can be added later in the profile.
      const image = await imageUpload(data.photo[0]).catch((error) => {
        console.error("Photo upload failed:", error);
        return null;
      });
      await updateUserProfile(data.name, image);
      await saveUser({ name: data.name, image }).catch((error) =>
        console.error("Could not save user:", error)
      );
      toast.success(
        image
          ? "Account created successfully"
          : "Account created, but your photo couldn't be uploaded. You can add one in your profile."
      );
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(authMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Track Your Progress & More!" from={from}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
        <Field
          label="Name"
          autoComplete="name"
          placeholder="Enter Your Name"
          error={errors.name?.message}
          {...register("name", { required: "Enter your name" })}
        />
        <Field
          label="Profile photo"
          type="file"
          accept="image/*"
          error={errors.photo?.message}
          {...register("photo", { required: "Choose a profile photo" })}
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Enter Your Email"
          error={errors.email?.message}
          {...register("email", { required: "Enter your email" })}
        />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          placeholder="Password"
          error={errors.password?.message}
          {...register("password", {
            required: "Enter a password",
            minLength: { value: 6, message: "Use at least 6 characters" },
            pattern: {
              value: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
              message:
                "Use an uppercase and a lowercase letter, a number and one of ! @ # $ & *",
            },
          })}
        />
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required: "Enter the password again",
            validate: (value) =>
              value === getValues("password") || "The passwords don't match",
          })}
        />
        <p className="text-white">
          Already have an account?{" "}
          <Link to="/login" state={location.state} className="link-brand">
            Login
          </Link>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brand mt-2 w-full md:rounded-[48px]"
        >
          {isSubmitting ? "Creating account..." : "Register"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Register;
