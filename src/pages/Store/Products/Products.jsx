import { useSearchParams } from "react-router-dom";
import CategoryList from "./CategoryList/CategoryList";
import ProductList from "./ProductList/ProductList";
import useCollection from "../../../hooks/useCollection";
import Loader from "../../../components/Shared/ui/Loader";
import { LoadError } from "../../../components/Shared/ui/StatusMessage";

const Products = () => {
  const { data: products, isPending, isError, refetch } = useCollection("products");
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = ["all", ...new Set(products.map((product) => product.category))];
  const requested = searchParams.get("category");
  const selectedCategory = categories.includes(requested) ? requested : "all";
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <section id="products" className="page-section">
      {isPending && <Loader />}
      {isError && <LoadError what="the products" onRetry={refetch} />}
      {products.length > 0 && (
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryClick={(category) =>
              setSearchParams({ category }, { preventScrollReset: true })
            }
          />
          <ProductList
            key={selectedCategory}
            category={selectedCategory}
            products={filteredProducts}
          />
        </div>
      )}
    </section>
  );
};

export default Products;
