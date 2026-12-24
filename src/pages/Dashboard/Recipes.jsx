import { useState } from "react";
import useCollection from "../../hooks/useCollection";
import Loader from "../../components/Shared/ui/Loader";
import Modal from "../../components/Shared/ui/Modal";
import SmartImage from "../../components/Shared/ui/SmartImage";
import { LoadError } from "../../components/Shared/ui/StatusMessage";
import PageTitle from "./PageTitle";

const Recipes = () => {
  const { data: recipes, isPending, isError, refetch } = useCollection("recipes");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const categories = ["All", ...new Set(recipes.map((recipe) => recipe.category))];
  const shown =
    category === "All"
      ? recipes
      : recipes.filter((recipe) => recipe.category === category);

  return (
    <>
      <PageTitle title="Recipes">Healthy meals to fuel your training.</PageTitle>
      {isPending && <Loader />}
      {isError && <LoadError what="the recipes" onRetry={refetch} />}
      {recipes.length > 0 && (
        <>
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
                className={`min-h-[2.75rem] rounded-full border px-5 transition duration-200 active:scale-95 ${
                  name === category
                    ? "border-brand bg-brand font-semibold text-black"
                    : "border-white/20 text-white hover:border-brand hover:text-brand"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <ul
            key={category}
            className="page-enter grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            {shown.map((recipe) => (
              <li key={recipe._id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(recipe);
                    setOpen(true);
                  }}
                  className="hover-lift group flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-neutral-900/70 text-left hover:border-brand/60"
                >
                  <span className="block h-44 w-full overflow-hidden">
                    <SmartImage
                      src={recipe.image}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block text-sm text-brand">
                      {recipe.category}
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-white">
                      {recipe.name}
                    </span>
                    <span className="mt-1 line-clamp-2 text-neutral-300">
                      {recipe.about}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.name}>
        {selected && (
          <>
            <SmartImage
              src={selected.image}
              className="mb-5 h-52 w-full rounded-xl object-cover sm:h-64"
            />
            <p className="mb-6 text-neutral-200">{selected.about}</p>
            <div className="grid gap-6 sm:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="mb-2 font-semibold text-brand">Ingredients</h3>
                <ul className="list-disc space-y-1 pl-5 marker:text-brand">
                  {selected.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-brand">How to make it</h3>
                <ol className="list-decimal space-y-2 pl-5 marker:text-brand">
                  {selected.how_to_make.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  );
};

export default Recipes;
