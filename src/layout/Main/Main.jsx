import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import NavBar from "../../components/Shared/NavBar/NavBar";
import Footer from "../../components/Shared/Footer/Footer";
import NavigationProgress from "../../components/Shared/ui/NavigationProgress";

const Main = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <NavigationProgress />
      <NavBar />
      <main key={pathname} className="page-enter flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
};

export default Main;
