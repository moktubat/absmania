import moment from "moment";
import { Link } from "react-router-dom";
import useCollection from "../../../hooks/useCollection";
import CardSkeletons from "../../Shared/ui/CardSkeletons";
import Reveal from "../../Shared/ui/Reveal";
import SectionHeading from "../../Shared/ui/SectionHeading";
import SmartImage from "../../Shared/ui/SmartImage";
import { LoadError } from "../../Shared/ui/StatusMessage";

const Blog = () => {
  const { data: blogs, isPending, isError, refetch } = useCollection("blogs");

  return (
    <section className="page-section">
      <SectionHeading
        label="Blogs"
        action={
          <Link to="/blogs" className="btn-ghost-brand">
            View All Blogs
          </Link>
        }
      />
      {isPending && <CardSkeletons className="h-[440px]" />}
      {isError && <LoadError what="the blogs" onRetry={refetch} />}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {blogs.slice(0, 4).map((blog, i) => (
          <Reveal key={blog._id} delay={i * 80} className="h-full">
            <article className="hover-lift group flex h-full flex-col rounded-xl border border-white/10 bg-neutral-900/70 p-3">
              <div className="relative overflow-hidden rounded-lg">
                <SmartImage
                  className="h-[190px] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  src={blog.imageUrl}
                />
                <p className="absolute right-0 top-0 rounded-bl-lg bg-brand px-3 py-1 text-sm font-semibold text-black">
                  {moment(blog.blogTime).format("Do MMM, YYYY")}
                </p>
              </div>
              <div className="flex flex-1 flex-col px-1 pt-4">
                <h3 className="text-xl font-bold text-white">{blog.blogTitle}</h3>
                <p className="mt-3 line-clamp-3 text-neutral-200">
                  {blog.description}
                </p>
                <p className="mb-5 mt-3 text-white">
                  <span className="text-brand">Category:</span> {blog.category}
                </p>
                <Link
                  to={`/blog/${blog._id}`}
                  aria-label={`Read full blog: ${blog.blogTitle}`}
                  className="btn-brand mt-auto w-full"
                >
                  Read full blog
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Blog;
