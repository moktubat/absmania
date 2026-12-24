import { Fragment, useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";
import { FaCartPlus, FaXmark } from "react-icons/fa6";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../provider/AuthProvider";
import useCart from "../../../hooks/useCart";
import Avatar from "../ui/Avatar";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/workouts", label: "Workout Programs" },
  { to: "/store", label: "Store" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
];

const navClass = ({ isActive }) => `nav-item ${isActive ? "is-active" : ""}`;

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logOut } = useContext(AuthContext);
  const [cart] = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const handleLogOut = () => {
    setIsMenuOpen(false);
    logOut()
      .then(() => navigate("/"))
      .catch(() => toast.error("We couldn't log you out. Please try again."));
  };

  const cartLink = (
    <NavLink
      to="/dashboard/cart"
      className={navClass}
      aria-label={`Cart, ${cart.length} items`}
    >
      <FaCartPlus className="text-lg" aria-hidden="true" />
      <span className="min-w-[1.25rem] rounded-full bg-brand px-1.5 text-center text-xs font-semibold leading-5 text-black">
        {cart.length}
      </span>
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/95">
      <div className="page-container flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          className="text-xl font-bold tracking-wide text-brand transition-opacity hover:opacity-80"
        >
          absMania
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"} className={navClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>{cartLink}</li>
            <li>
              {user ? (
                <Menu as="div" className="relative">
                  <Menu.Button
                    aria-label="Account menu"
                    className="flex rounded-full ring-2 ring-transparent transition duration-200 hover:ring-brand"
                  >
                    <Avatar
                      src={user.photoURL}
                      name={user.displayName || user.email}
                    />
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition duration-150 ease-out"
                    enterFrom="opacity-0 -translate-y-1"
                    leave="transition duration-100 ease-in"
                    leaveTo="opacity-0 -translate-y-1"
                  >
                    <Menu.Items className="absolute right-0 mt-3 w-56 rounded-xl border border-white/10 bg-neutral-900 p-2 shadow-xl focus:outline-none">
                      <p className="truncate px-3 py-2 text-sm text-neutral-400">
                        {user.displayName || user.email}
                      </p>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/dashboard"
                            className={`block rounded-lg px-3 py-2.5 transition-colors ${
                              active ? "bg-brand text-black" : "text-white"
                            }`}
                          >
                            Dashboard
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            type="button"
                            onClick={handleLogOut}
                            className={`block w-full rounded-lg px-3 py-2.5 text-left transition-colors ${
                              active ? "bg-brand text-black" : "text-white"
                            }`}
                          >
                            Logout
                          </button>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </Menu>
              ) : (
                <NavLink to="/login" className={navClass}>
                  Login
                </NavLink>
              )}
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <span className="px-2">{cartLink}</span>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:text-brand"
          >
            {isMenuOpen ? (
              <FaXmark className="h-6 w-6" aria-hidden="true" />
            ) : (
              <HiOutlineBars3BottomRight className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <Transition
        show={isMenuOpen}
        as="nav"
        id="mobile-menu"
        aria-label="Main"
        className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-white/10 bg-black shadow-2xl lg:hidden"
        enter="transition duration-200 ease-out"
        enterFrom="opacity-0 -translate-y-2"
        leave="transition duration-150 ease-in"
        leaveTo="opacity-0 -translate-y-2"
      >
        <ul className="page-container divide-y divide-white/10 py-2">
          {[
            ...links,
            user
              ? { to: "/dashboard", label: "Dashboard" }
              : { to: "/login", label: "Login" },
          ].map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3.5 text-lg font-medium transition-colors hover:text-brand ${
                    isActive ? "text-brand" : "text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {user && (
            <li>
              <button
                type="button"
                onClick={handleLogOut}
                className="block w-full py-3.5 text-left text-lg font-medium text-white transition-colors hover:text-brand"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </Transition>
    </header>
  );
};

export default NavBar;
