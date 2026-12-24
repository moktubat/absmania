import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const notFound =
    error?.status === 404 || (isRouteErrorResponse(error) && error.status === 404);

  return (
    <div className="page-container flex min-h-[70vh] flex-col items-center justify-center gap-4 py-16 text-center">
      {notFound && <p className="text-7xl font-bold text-brand">404</p>}
      <h1 className="section-title">
        {notFound ? "We couldn't find that page" : "This page didn't load"}
      </h1>
      <p className="max-w-md text-neutral-300">
        {notFound
          ? "It may have moved, or the link may be out of date."
          : "Check your connection, then try again."}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {!notFound && (
          <button
            type="button"
            className="btn-ghost-brand"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        )}
        <Link to="/" className="btn-brand">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
