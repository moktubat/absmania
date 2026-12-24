import { categoryName } from "../../categories";

const CategoryList = ({ categories, onCategoryClick, selectedCategory }) => (
  <div className="lg:w-52 lg:shrink-0">
    <h2 className="mb-4 text-2xl font-semibold text-brand lg:mb-6">Categories</h2>
    <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
      {categories.map((category) => {
        const selected = selectedCategory === category;
        return (
          <li key={category}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryClick(category)}
              className={`min-h-[2.75rem] w-full rounded-lg border px-4 text-left transition duration-200 active:scale-[0.98] ${
                selected
                  ? "border-brand bg-brand font-semibold text-black"
                  : "border-white/20 text-white hover:border-brand hover:text-brand lg:border-transparent"
              }`}
            >
              {categoryName(category)}
            </button>
          </li>
        );
      })}
    </ul>
  </div>
);

export default CategoryList;
