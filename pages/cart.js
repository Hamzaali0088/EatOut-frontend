import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, subtotal, deliveryFee, total, updateQuantity, removeItem } =
    useCart();

  const hasItems = items.length > 0;

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,2fr),minmax(0,1fr)]">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold text-slate-900">Your cart</h1>
        {!hasItems ? (
          <div className="card flex flex-col items-start gap-3 p-6 text-sm text-slate-500">
            <p>Your cart is empty.</p>
            <Link href="/menu" className="btn-primary text-xs">
              Browse menu
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-xs font-medium text-slate-400 hover:text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-1 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="h-6 w-6 rounded-full text-lg leading-none text-slate-600 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="mx-2 min-w-[1.5rem] text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="h-6 w-6 rounded-full text-lg leading-none text-slate-600 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <aside className="space-y-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-slate-900">
            Order summary
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery fee</dt>
              <dd>{hasItems ? `$${deliveryFee.toFixed(2)}` : "-"}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-semibold text-slate-900">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>
          <Link
            href={hasItems ? "/checkout" : "/menu"}
            className={`btn-primary mt-4 block w-full text-center text-sm ${
              !hasItems ? "opacity-70" : ""
            }`}
          >
            {hasItems ? "Proceed to checkout" : "Add items to cart"}
          </Link>
        </div>
      </aside>
    </div>
  );
}

