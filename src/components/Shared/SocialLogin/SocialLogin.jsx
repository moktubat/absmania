import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { saveUser } from "../../../api/auth";
import { authMessage } from "../../../api/authMessage";
import { useNavigate } from "react-router-dom";

const SocialLogin = ({ from }) => {
  const { googleSignIn, setLoading, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      const { user } = await googleSignIn();
      // Being signed in doesn't depend on this record, so a failure here
      // must not block the member.
      await saveUser({
        name: user.displayName,
        image: user.photoURL,
      }).catch((error) => console.error("Could not save user:", error));
      toast.success(`Welcome, ${user.displayName || "member"}!`);
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(authMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      disabled={loading}
      className="flex min-h-[3rem] w-full items-center justify-center gap-3 rounded-full border border-brand px-4 py-2 font-bold text-white transition duration-200 hover:bg-brand hover:text-black active:scale-[0.98] disabled:opacity-60"
    >
      <FcGoogle className="text-3xl" aria-hidden="true" /> Login with google
    </button>
  );
};

export default SocialLogin;
