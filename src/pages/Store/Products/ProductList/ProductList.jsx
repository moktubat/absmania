import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { AuthContext } from "../../../../provider/AuthProvider";
import { addToCart } from "../../../../api/fetch";
import useCart from "../../../../hooks/useCart";
import Pagination from "../../../../components/Shared/ui/Pagination";
import SmartImage from "../../../../components/Shared/ui/SmartImage";
import { categoryName } from "../../categories";

const productsPerPage = 6;

const ProductList = ({ products, category }) => {
  const { user } = useContext(AuthContext);
  const [, , refetchCart] = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(1);
  const [addingId, setAddingId] = useState(null);

  const currentProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handleAddToCart = async (product) => {
    if (!user?.email) {
      const result = await Swal.fire({
        icon: "info",
        iconColor: "#FFED00",
        title: "Please login first",
        text: "Your cart is saved to your account.",
        showCancelButton: true,
        background: "#0a0a0a",
        color: "#fff",
        confirmButtonColor: "#FFED00",
        cancelButtonColor: "#404040",
        confirmButtonText: '<span style="color:#000">Login Now!</span>',
        cancelButtonText: "Keep browsing",
      });
      if (result.isConfirmed) navigate("/login", { state: { from: location } });
      return;
    }

    setAddingId(product._id);
    try {
      await addToCart(product._id);
      toast.success(`${product.name} added to cart`);
      refetchCart();
    } catch (error) {
      toast.error(
        error.status === 409
          ? `${product.name} is out of stock`
          : "The product wasn't added. Please try again."
      );
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div className="min-w-0 flex-1">
      <h2 className="mb-4 text-2xl font-semibold text-brand lg:mb-6">
        {categoryName(category)}
      </h2>
      <ul
        key={currentPage}
        className="page-enter grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {currentProducts.map((product) => (
          <li
            key={product._id}
            className="hover-lift group flex flex-col overflow-hidden rounded-xl bg-white text-neutral-900"
          >
            <div className="h-72 overflow-hidden">
              <SmartImage
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                src={product.image}
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-lg font-semibold tracking-tight">
                {product.name}
              </h3>
              <p className="pb-4 pt-1.5 text-neutral-700">{product.description}</p>
              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="text-3xl font-bold">${product.price}</span>
                <button
                  type="button"
                  disabled={!product.available || addingId === product._id}
                  aria-label={
                    product.available
                      ? `Add ${product.name} to cart`
                      : `${product.name} is out of stock`
                  }
                  onClick={() => handleAddToCart(product)}
                  className="min-h-[2.75rem] rounded-lg border border-black bg-black px-5 font-medium text-brand transition duration-200 hover:bg-brand hover:text-black focus-visible:outline-black active:scale-95 disabled:border-neutral-300 disabled:bg-neutral-200 disabled:text-neutral-600"
                >
                  {!product.available
                    ? "Out of stock"
                    : addingId === product._id
                    ? "Adding..."
                    : "Add to cart"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Pagination
        label="Product pages"
        page={currentPage}
        totalPages={Math.ceil(products.length / productsPerPage)}
        onChange={(page) => {
          setCurrentPage(page);
          document.getElementById("products")?.scrollIntoView();
        }}
      />
    </div>
  );
};

export default ProductList;
