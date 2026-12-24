import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import Loader from "../components/Shared/ui/Loader";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (user) return children;
  if (loading) return <Loader className="min-h-screen items-center" />;
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivateRoute;
