import { useContext } from "react";
import moment from "moment";
import { Link } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";
import useActivities from "../../hooks/useActivities";
import useCart from "../../hooks/useCart";
import useCollection from "../../hooks/useCollection";
import Loader from "../../components/Shared/ui/Loader";
import SmartImage from "../../components/Shared/ui/SmartImage";
import { LoadError } from "../../components/Shared/ui/StatusMessage";
import ActivityChart from "./ActivityChart";
import PageTitle from "./PageTitle";
import { cartTotal, currentStreak, groupCart, lastSevenDays, plural } from "./stats";

const Stat = ({ label, value, note }) => (
  <div className="panel">
    <p className="text-sm text-neutral-300">{label}</p>
    <p className="mt-1 text-3xl font-bold text-white sm:text-4xl">{value}</p>
    <p className="mt-1 text-sm text-neutral-400">{note}</p>
  </div>
);

const PanelHeader = ({ title, to, linkLabel }) => (
  <div className="mb-4 flex items-center justify-between gap-4">
    <h2 className="text-lg font-semibold text-white">{title}</h2>
    <Link to={to} className="link-brand text-sm text-neutral-200">
      {linkLabel}
    </Link>
  </div>
);

const Overview = () => {
  const { user } = useContext(AuthContext);
  const { activities, isLoading, isError, refetch } = useActivities();
  const [cart, cartLoading, refetchCart, cartError] = useCart();
  const { data: workouts } = useCollection("workouts");
  const { data: blogs } = useCollection("blogs");

  const week = lastSevenDays(activities);
  const streak = currentStreak(activities);
  const known = !isLoading && !isError;
  const cartKnown = !cartLoading && !cartError;
  const firstName = user.displayName?.split(" ")[0];

  return (
    <>
      <PageTitle
        title={firstName ? `Welcome, ${firstName}` : "Welcome"}
        action={
          <Link to="/dashboard/activity" className="btn-brand">
            Log a workout
          </Link>
        }
      >
        Here&apos;s how your training is going.
      </PageTitle>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat
          label="Workouts"
          value={known ? week.workouts : "–"}
          note="Last 7 days"
        />
        <Stat
          label="Active minutes"
          value={known ? week.minutes : "–"}
          note="Last 7 days"
        />
        <Stat
          label="Current streak"
          value={known ? plural(streak, "day") : "–"}
          note="Days in a row"
        />
        <Stat
          label="In your cart"
          value={cartKnown ? cart.length : "–"}
          note={cartKnown ? `$${cartTotal(cart)} total` : "Total unavailable"}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
        <section className="panel">
          {isLoading ? (
            <Loader />
          ) : isError ? (
            <LoadError what="your workouts" onRetry={refetch} />
          ) : (
            <>
              <ActivityChart activities={activities} />
              {activities.length === 0 && (
                <p className="mt-5 text-neutral-300">
                  No workouts yet.{" "}
                  <Link to="/dashboard/activity" className="link-brand text-white">
                    Log your first one
                  </Link>{" "}
                  to see it here.
                </p>
              )}
            </>
          )}
        </section>

        <section className="panel">
          <PanelHeader title="Cart" to="/dashboard/cart" linkLabel="View cart" />
          {cartLoading && <Loader className="py-10" />}
          {cartError && <LoadError what="your cart" onRetry={refetchCart} />}
          {cartKnown && cart.length === 0 && (
            <p className="text-neutral-300">
              Your cart is empty.{" "}
              <Link to="/store" className="link-brand text-white">
                Browse the store
              </Link>
            </p>
          )}
          <ul className="divide-y divide-white/10">
            {groupCart(cart)
              .slice(0, 4)
              .map((line) => (
                <li key={line.productId} className="flex items-center gap-3 py-3">
                  <SmartImage
                    src={line.image}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <p className="min-w-0 flex-1 truncate text-white">{line.name}</p>
                  <p className="text-sm text-neutral-300">
                    {line.ids.length} × ${line.price}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      </div>

      <section className="mt-10">
        <PanelHeader title="Workout programs" to="/workouts" linkLabel="View all" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {workouts.slice(0, 3).map((workout) => (
            <Link
              key={workout._id}
              to={`/workout/${workout._id}`}
              className="media-card h-44 last:sm:hidden last:xl:block"
            >
              <SmartImage
                src={workout.image}
                className="h-full w-full object-cover"
              />
              <div className="media-card-shade" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-xl font-semibold text-white">{workout.name}</h3>
                <p className="text-sm text-neutral-200">{workout.duration}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <PanelHeader title="Latest articles" to="/blogs" linkLabel="View all" />
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {[...blogs]
            .sort((a, b) => b.blogTime.localeCompare(a.blogTime))
            .slice(0, 3)
            .map((blog) => (
              <li key={blog._id}>
                <Link
                  to={`/blog/${blog._id}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 text-white transition-colors hover:text-brand"
                >
                  <span className="font-medium">{blog.blogTitle}</span>
                  <span className="text-sm text-neutral-400">
                    {blog.category} · {moment(blog.blogTime).format("D MMM YYYY")}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
};

export default Overview;
