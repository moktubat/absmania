import { useQuery } from "@tanstack/react-query";
import {
  getAllBlogs,
  getAllRecipes,
  getAllShopProducts,
  getAllTestimonials,
  getAllTrainers,
  getAllWorkOuts,
} from "../api/fetch";

const sources = {
  blogs: getAllBlogs,
  recipes: getAllRecipes,
  products: getAllShopProducts,
  testimonials: getAllTestimonials,
  trainers: getAllTrainers,
  workouts: getAllWorkOuts,
};

// Public, read-only lists. Cached, so moving between pages is instant.
const useCollection = (name) => {
  const { data = [], isPending, isError, refetch } = useQuery({
    queryKey: ["collection", name],
    queryFn: sources[name],
  });
  return { data, isPending, isError, refetch };
};

export default useCollection;
