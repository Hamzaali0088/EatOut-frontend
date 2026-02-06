import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../lib/api";

export default function CheckoutPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!items.length) {
      router.replace("/cart");
      return;
    }
    if (!isAuthenticated) {
      router.replace({
        pathname: "/login",
        query: { next: "/checkout" }
      });
    }
  }, [isAuthenticated, items.length, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated || !items.length) return;
    setLoading(true);
    setError("");
    try {
      const order = await placeOrder({
        items,
        address: { line: address, note },
        paymentMethod,
        user
      });
      clearCart();
      router.push("/profile/orders");
    } catch (err) {
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) {
    return null;
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,2fr),minmax(0,1fr)]">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold text-slate-900">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card space-y-3 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Delivery address
            </h2>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, building, floor, landmark"
              className="input min-h-[90px] resize-none text-sm"
            />
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add delivery instructions (optional)"
              className="input min-h-[70px] resize-none text-xs"
            />
          </div>
          <div className="card space-y-3 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Payment method
            </h2>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
              <div>
                <p className="font-medium text-slate-900">
                  Cash on delivery (COD)
                </p>
                <p className="text-xs text-slate-500">
                  Pay with cash or card when your order arrives.
                </p>
              </div>
              <input
                type="radio"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
            </label>
          </div>
          {error && (
            <p className="text-xs font-medium text-red-500">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-sm"
          >
            {loading ? "Placing order..." : "Place order"}
          </button>
        </form>
      </section>

      <aside className="space-y-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-slate-900">
            Order summary
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-slate-600">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery fee</dt>
              <dd>${deliveryFee.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-semibold text-slate-900">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}

