import { Fragment, useContext, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Dialog, Transition } from "@headlessui/react";
import { toast } from "react-hot-toast";
import {
  FaArrowLeft,
  FaBars,
  FaBowlFood,
  FaCartShopping,
  FaChartSimple,
  FaDumbbell,
  FaRightFromBracket,
  FaUser,
  FaXmark,
} from "react-icons/fa6";
import { AuthContext } from "../../provider/AuthProvider";
import useCart from "../../hooks/useCart";
import Avatar from "../../components/Shared/ui/Avatar";
import NavigationProgress from "../../components/Shared/ui/NavigationProgress";

const links = [
  { to: "/dashboard", label: "Overview", icon: FaChartSimple, end: true },
  { to: "/dashboard/activity", label: "Workout Log", icon: FaDumbbell },
  { to: "/dashboard/cart", label: "My Cart", icon: FaCartShopping },
  { to: "/dashboard/recipes", label: "Recipes", icon: FaBowlFood },
  { to: "/dashboard/profile", label: "Profile", icon: FaUser },
];

const rowClass =
  "flex min-h-[2.75rem] w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left font-medium transition duration-200";

const Sidebar = ({ onNavigate }) => {
  const { user, logOut } = useContext(AuthContext);
  const [cart] = useCart();
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut()
      .then(() => navigate("/"))
      .catch(() => toast.error("We couldn't log you out. Please try again."));
  };

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-5">
      <Link to="/" className="px-4 pt-1 text-2xl font-bold text-brand">
        absMania
      </Link>
      <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
        <Avatar
          src={user.photoURL}
          name={user.displayName || user.email}
          className="h-11 w-11"
        />
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">
            {user.displayName || "Member"}
          </p>
          <p className="truncate text-sm text-neutral-400">{user.email}</p>
        </div>
      </div>
      <nav aria-label="Dashboard">
        <ul className="space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `${rowClass} ${
                    isActive
                      ? "bg-brand text-black"
                      : "text-white hover:bg-white/10 hover:text-brand"
                  }`
                }
              >
                <Icon aria-hidden="true" />
                {label}
                {to.endsWith("cart") && cart.length > 0 && (
                  <span className="ml-auto rounded-full bg-black px-2 text-sm text-brand">
                    {cart.length}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <Link
          to="/"
          className={`${rowClass} text-white hover:bg-white/10 hover:text-brand`}
        >
          <FaArrowLeft aria-hidden="true" /> Back to website
        </Link>
        <button
          type="button"
          onClick={handleLogOut}
          className={`${rowClass} text-white hover:bg-white/10 hover:text-brand`}
        >
          <FaRightFromBracket aria-hidden="true" /> Logout
        </button>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-black lg:pl-72">
      <NavigationProgress />
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-ink lg:block">
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-black/95 px-4 sm:px-6 lg:hidden">
        <Link to="/" className="text-xl font-bold text-brand">
          absMania
        </Link>
        <button
          type="button"
          aria-label="Open dashboard menu"
          onClick={() => setOpen(true)}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white transition-colors hover:text-brand"
        >
          <FaBars aria-hidden="true" />
        </button>
      </header>

      <Transition show={open} as={Fragment}>
        <Dialog onClose={setOpen} className="relative z-50 lg:hidden">
          <Transition.Child
            as={Fragment}
            enter="transition-opacity duration-200"
            enterFrom="opacity-0"
            leave="transition-opacity duration-150"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-transform duration-200 ease-out"
            enterFrom="-translate-x-full"
            leave="transition-transform duration-150 ease-in"
            leaveTo="-translate-x-full"
          >
            <Dialog.Panel className="fixed inset-y-0 left-0 w-72 max-w-[85vw] border-r border-white/10 bg-ink">
              <Dialog.Title className="sr-only">Dashboard menu</Dialog.Title>
              <button
                type="button"
                aria-label="Close dashboard menu"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white transition-colors hover:text-brand"
              >
                <FaXmark aria-hidden="true" />
              </button>
              <Sidebar onNavigate={() => setOpen(false)} />
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>

      <main
        key={pathname}
        className="page-enter mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12"
      >
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
};

export default Dashboard;
