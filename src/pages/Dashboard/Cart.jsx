import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaCartShopping, FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { addToCart, removeFromCart } from "../../api/fetch";
import useCart from "../../hooks/useCart";
import Loader from "../../components/Shared/ui/Loader";
import SmartImage from "../../components/Shared/ui/SmartImage";
import StatusMessage, {
  LoadError,
} from "../../components/Shared/ui/StatusMessage";
import PageTitle from "./PageTitle";
import { cartTotal, groupCart, plural } from "./stats";

const stepClass =
  "flex h-11 w-11 items-center justify-center text-sm text-white transition-colors hover:text-brand disabled:opacity-40";

const Cart = () => {
  const [cart, isLoading, refetch, isError] = useCart();
  const [busy, setBusy] = useState(false);

  const update = async (action) => {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(
        error.status === 409
          ? "That product is out of stock."
          : "Your cart wasn't updated. Please try again."
      );
    } finally {
      await refetch();
      setBusy(false);
    }
  };

  const addOne = (line) =>
    update(() => addToCart(line.productId));
  const removeOne = (line) =>
    update(() => removeFromCart(line.ids[line.ids.length - 1]));
  const removeLine = (line) =>
    update(() =>
      Promise.all(line.ids.map((id) => removeFromCart(id)))
    );

  const lines = groupCart(cart);
  const order = [
    ...lines.map((line) => `${line.ids.length} x ${line.name}`),
    `Total: $${cartTotal(cart)}`,
  ].join("\n");

  return (
    <>
      <PageTitle title="My Cart">
        {cart.length > 0 && `${plural(cart.length, "item")} saved to your account.`}
      </PageTitle>
      {isLoading && <Loader />}
      {isError && <LoadError what="your cart" onRetry={refetch} />}
      {!isLoading && !isError && cart.length === 0 && (
        <StatusMessage
          icon={FaCartShopping}
          title="Your cart is empty"
          action={
            <Link to="/store" className="btn-brand">
              Browse the store
            </Link>
          }
        >
          Gear you add in the store will show up here.
        </StatusMessage>
      )}
      {lines.length > 0 && (
        <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[1fr_320px]">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {lines.map((line) => (
              <li
                key={line.productId}
                className="grid grid-cols-[5rem_1fr] items-center gap-4 py-5 sm:grid-cols-[6rem_1fr_auto]"
              >
                <SmartImage
                  src={line.image}
                  className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24"
                />
                <div className="min-w-0">
                  <h2 className="font-semibold text-white sm:text-lg">
                    {line.name}
                  </h2>
                  <p className="text-neutral-300">${line.price} each</p>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1">
                  <div className="flex items-center rounded-lg border border-white/20">
                    <button
                      type="button"
                      className={stepClass}
                      disabled={busy || line.ids.length === 1}
                      aria-label={`One fewer ${line.name}`}
                      onClick={() => removeOne(line)}
                    >
                      <FaMinus aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center tabular-nums text-white">
                      {line.ids.length}
                    </span>
                    <button
                      type="button"
                      className={stepClass}
                      disabled={busy}
                      aria-label={`One more ${line.name}`}
                      onClick={() => addOne(line)}
                    >
                      <FaPlus aria-hidden="true" />
                    </button>
                  </div>
                  <p className="w-20 text-right font-semibold tabular-nums text-white">
                    ${(line.price * line.ids.length).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    disabled={busy}
                    aria-label={`Remove ${line.name} from cart`}
                    onClick={() => removeLine(line)}
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white/10 hover:text-red-300 disabled:opacity-40"
                  >
                    <FaTrash aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <section className="panel xl:sticky xl:top-8">
            <div className="flex items-baseline justify-between text-white">
              <h2 className="text-lg font-semibold">Total</h2>
              <p className="text-3xl font-bold">${cartTotal(cart)}</p>
            </div>
            <p className="my-4 text-sm text-neutral-300">
              Online checkout isn&apos;t available yet. Send us your order and
              we&apos;ll get back to you.
            </p>
            <Link
              to={`/contact?order=${encodeURIComponent(order)}#note`}
              className="btn-brand w-full"
            >
              Send order request
            </Link>
          </section>
        </div>
      )}
    </>
  );
};

export default Cart;
