import { useForm } from "react-hook-form";
import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../../../provider/AuthProvider";
import { authMessage } from "../../../api/authMessage";
import { Field, PasswordField } from "../../Shared/ui/Field";
import AuthLayout from "../AuthLayout";

const Login = () => {
  const { signIn, resetPassword, setLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await signIn(data.email, data.password);
      toast.success("You're logged in.");
      navigate(from, { replace: true });
    } catch (error) {
      setLoading(false);
      toast.error(authMessage(error));
    }
  };

  const handleResetPassword = async () => {
    if (!(await trigger("email", { shouldFocus: true }))) return;
    try {
      await resetPassword(getValues("email"));
      toast.success("Check your email for a reset link.");
    } catch (error) {
      toast.error(authMessage(error));
    }
  };

  return (
    <AuthLayout title="Welcome Back!" from={from}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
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
          autoComplete="current-password"
          placeholder="Enter Your Password"
          error={errors.password?.message}
          {...register("password", { required: "Enter your password" })}
        />
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 text-white">
          <button type="button" onClick={handleResetPassword} className="link-brand">
            Forgot Password?
          </button>
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/register" state={location.state} className="link-brand">
              Sign Up
            </Link>
          </p>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brand mt-2 w-full md:rounded-[48px]"
        >
          {isSubmitting ? "Logging in..." : "Log In"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
