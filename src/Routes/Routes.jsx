import { Navigate, createBrowserRouter } from "react-router-dom";
import Main from "../layout/Main/Main";
import Home from "../components/Home/Home/Home";
import ErrorPage from "./ErrorPage";
import PrivateRoute from "./PrivateRoute";
import { getBlog, getWorkOut } from "../api/fetch";

// Every page except the home page is downloaded when it is first visited.
const page = (load) => async () => ({ Component: (await load()).default });

const orNotFound = (item) => {
  if (!item) throw new Response("Not found", { status: 404 });
  return item;
};

const workoutLoader = async ({ params }) =>
  orNotFound(await getWorkOut(params.id));

const subProgramLoader = async ({ params }) => {
  const workout = orNotFound(await getWorkOut(params.id));
  return {
    ...orNotFound(workout.subPrograms?.[params.index]),
    parent: { _id: workout._id, name: workout.name, image: workout.image },
  };
};

const singleWorkout = page(() => import("../pages/Workouts/SingleWorkout"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        // Keeps the menu and footer on screen when a page fails
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Home /> },
          { path: "about", lazy: page(() => import("../pages/About/About")) },
          { path: "workouts", lazy: page(() => import("../pages/Workouts/Workouts")) },
          { path: "workout/:id", loader: workoutLoader, lazy: singleWorkout },
          {
            path: "workout/:id/program/:index",
            loader: subProgramLoader,
            lazy: singleWorkout,
          },
          { path: "store", lazy: page(() => import("../pages/Store/Store")) },
          { path: "blogs", lazy: page(() => import("../pages/Blogs/Blogs")) },
          {
            path: "blog/:id",
            loader: async ({ params }) => orNotFound(await getBlog(params.id)),
            lazy: page(() => import("../pages/Blogs/ViewSingleBlog")),
          },
          { path: "contact", lazy: page(() => import("../pages/Contact/Contact")) },
          {
            path: "login",
            lazy: page(() => import("../components/userComponents/Login/Login")),
          },
          {
            path: "register",
            lazy: page(() => import("../components/userComponents/Register/SignUp")),
          },
          { path: "cart", element: <Navigate to="/dashboard/cart" replace /> },
          {
            path: "*",
            loader: () => {
              throw new Response("Not found", { status: 404 });
            },
          },
        ],
      },
    ],
  },
  {
    path: "/dashboard",
    errorElement: <ErrorPage />,
    lazy: async () => {
      const { default: Dashboard } = await import("../layout/Dashboard/Dashboard");
      return {
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      };
    },
    children: [
      { index: true, lazy: page(() => import("../pages/Dashboard/Overview")) },
      { path: "activity", lazy: page(() => import("../pages/Dashboard/Activity")) },
      { path: "cart", lazy: page(() => import("../pages/Dashboard/Cart")) },
      { path: "recipes", lazy: page(() => import("../pages/Dashboard/Recipes")) },
      { path: "profile", lazy: page(() => import("../pages/Dashboard/Profile")) },
    ],
  },
]);
