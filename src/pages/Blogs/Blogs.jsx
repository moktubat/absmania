import { useState } from "react";
import moment from "moment";
import { Link } from "react-router-dom";
import useCollection from "../../hooks/useCollection";
import Avatar from "../../components/Shared/ui/Avatar";
import Loader from "../../components/Shared/ui/Loader";
import NewsletterForm from "../../components/Shared/ui/NewsletterForm";
import Pagination from "../../components/Shared/ui/Pagination";
import SmartImage from "../../components/Shared/ui/SmartImage";
import { LoadError } from "../../components/Shared/ui/StatusMessage";

const blogsPerPage = 3;
const swatches = [
  "bg-green-300",
  "bg-indigo-300",
  "bg-yellow-300",
  "bg-blue-300",
  "bg-pink-300",
  "bg-orange-300",
];

const Blogs = () => {
  const { data: blogs, isPending, isError, refetch } = useCollection("blogs");
  const [currentPage, setCurrentPage] = useState(1);
  const [topic, setTopic] = useState(null);

  const counts = blogs.reduce(
    (all, { category }) => ({ ...all, [category]: (all[category] || 0) + 1 }),
    {}
  );
  const topics = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const matching = topic
    ? blogs.filter((blog) => blog.category === topic)
    : blogs;
  const currentBlogs = matching.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  const selectTopic = (category) => {
    setTopic(topic === category ? null : category);
    setCurrentPage(1);
  };

  return (
    <div className="page-section">
      <h1 className="section-label mb-8">{topic || "Blogs"}</h1>
      {isPending && <Loader />}
      {isError && <LoadError what="the blogs" onRetry={refetch} />}
      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        {blogs.length > 0 && (
          <div>
            <div key={`${topic}-${currentPage}`} className="page-enter space-y-5">
              {currentBlogs.map((blog) => (
                <Link
                  key={blog._id}
                  to={`/blog/${blog._id}`}
                  className="hover-lift group flex flex-col overflow-hidden rounded-xl border border-brand/70 bg-black text-white hover:bg-brand hover:text-black sm:flex-row"
                >
                  <div className="h-52 shrink-0 overflow-hidden sm:h-auto sm:w-56">
                    <SmartImage
                      src={blog.imageUrl}
                      className="h-full w-full object-cover opacity-80 transition duration-500 ease-out group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <h2 className="mb-2 text-2xl font-bold">{blog.blogTitle}</h2>
                      <p className="line-clamp-4">{blog.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Avatar src={blog.authorImg} name={blog.authorName} />
                      <div>
                        <p className="text-sm font-semibold capitalize">
                          {blog.authorName}
                        </p>
                        <p className="text-xs">
                          {moment(blog.blogTime).format("Do MMM, YYYY - hh:mm a")}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Pagination
              label="Blog pages"
              page={currentPage}
              totalPages={Math.ceil(matching.length / blogsPerPage)}
              onChange={(page) => {
                setCurrentPage(page);
                window.scrollTo(0, 0);
              }}
            />
          </div>
        )}

        <aside className="space-y-10 text-white">
          {topics.length > 0 && (
            <div>
              <h2 className="mb-3 text-lg font-bold uppercase text-brand">
                Popular Topics
              </h2>
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {topics.map(([category, count], i) => (
                  <li key={category}>
                    <button
                      type="button"
                      aria-pressed={topic === category}
                      onClick={() => selectTopic(category)}
                      className={`group flex w-full items-center gap-3 px-1 py-4 text-left transition-all duration-300 ease-out hover:pl-4 ${topic === category
                          ? "pl-4 font-semibold text-brand"
                          : "text-white group-hover:text-brand"
                        }`}
                    >
                      <span
                        className={`h-4 w-4 shrink-0 transition-all duration-300 ease-out group-hover:scale-125 ${topic === category
                            ? "scale-125 ring-2 ring-brand ring-offset-2 ring-offset-black"
                            : ""
                          } ${swatches[i % swatches.length]}`}
                      />
                      <span className="transition-colors duration-300">
                        {category}
                      </span>
                      <span className="ml-auto whitespace-nowrap transition-colors duration-300">
                        {count} {count === 1 ? "article" : "articles"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {topic && (
                <button
                  type="button"
                  onClick={() => selectTopic(topic)}
                  className="link-brand mt-4"
                >
                  Show all topics
                </button>
              )}
            </div>
          )}
          <div>
            <h2 className="mb-2 text-lg font-bold uppercase text-brand">
              Subscribe
            </h2>
            <p className="mb-4">
              Subscribe to our newsletter. We deliver the best health related
              articles to your inbox
            </p>
            <NewsletterForm stacked />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Blogs;
