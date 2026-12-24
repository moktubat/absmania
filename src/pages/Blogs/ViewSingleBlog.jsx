import moment from "moment";
import { Link, useLoaderData } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa6";
import Avatar from "../../components/Shared/ui/Avatar";
import SmartImage from "../../components/Shared/ui/SmartImage";

const ViewSingleBlog = () => {
  const {
    imageUrl,
    category,
    blogTime,
    authorName,
    authorImg,
    blogTitle,
    description,
  } = useLoaderData();

  return (
    <article className="page-section !max-w-screen-md">
      <Link
        to="/blogs"
        className="link-brand mb-6 inline-flex items-center gap-2 text-neutral-200 no-underline"
      >
        <FaChevronLeft aria-hidden="true" className="text-sm" />
        All blogs
      </Link>
      <header className="relative flex min-h-[22rem] items-end overflow-hidden rounded-2xl md:min-h-[27rem]">
        <SmartImage
          src={imageUrl}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative p-5 sm:p-8">
          <p className="mb-3 inline-block rounded bg-brand px-4 py-1 font-bold text-black">
            {category}
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {blogTitle}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <Avatar
              src={authorImg}
              name={authorName}
              className="h-10 w-10 border border-brand"
            />
            <div className="font-bold text-brand">
              <p className="text-sm">{authorName}</p>
              <p className="text-xs">
                {moment(blogTime).format("Do MMM, YYYY - hh:mm a")}
              </p>
            </div>
          </div>
        </div>
      </header>
      <p className="mt-10 whitespace-pre-line text-lg leading-relaxed text-neutral-200">
        {description.replace(/\n{3,}/g, "\n\n")}
      </p>
    </article>
  );
};

export default ViewSingleBlog;
