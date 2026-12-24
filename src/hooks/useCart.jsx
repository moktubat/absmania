import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { getCart } from "../api/fetch";

const useCart = () => {
  const { user } = useContext(AuthContext);
  const email = user?.email;

  const { isLoading, isError, refetch, data: cart = [] } = useQuery({
    queryKey: ["carts", email],
    queryFn: getCart,
    enabled: Boolean(email),
  });

  return [cart, isLoading, refetch, isError];
};

export default useCart;
