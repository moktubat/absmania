import contact from "../../assets/optimized/contact.webp";
import SocialLogin from "../Shared/SocialLogin/SocialLogin";

// Shared frame of the login and register pages.
const AuthLayout = ({ title, from, children }) => (
  <div className="page-section">
    <h1 className="section-title">{title}</h1>
    <p className="mt-2 text-neutral-200">Start your fitness journey today.</p>
    <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        {children}
        <div className="my-8 flex items-center gap-4 text-white">
          <div className="h-px flex-1 bg-white/40" />
          <p>Or</p>
          <div className="h-px flex-1 bg-white/40" />
        </div>
        <SocialLogin from={from} />
        <p className="pt-4 text-sm text-neutral-400">
          By signing in, you agree to the Terms & Conditions and Privacy Policy
        </p>
      </div>
      <img
        src={contact}
        alt=""
        className="hidden h-[540px] w-full rounded-[48px] object-cover object-center lg:block"
      />
    </div>
  </div>
);

export default AuthLayout;
