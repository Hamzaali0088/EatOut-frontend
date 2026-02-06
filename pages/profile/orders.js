import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { fetchOrders } from "../../lib/api";

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace({
        pathname: "/login",
        query: { next: "/profile/orders" }
      });
      return;
    }
    let active = true;
    setLoading(true);
    fetchOrders(user.id)
      .then((data) => {
        if (!active) return;
        setOrders(data);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [isAuthenticated, user?.id, router]);

  const handleReorder = (order) => {
    // UX only placeholder - real implementation would add items to cart.
    router.push("/menu");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">My orders</h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your recent orders and quickly reorder your favorites.
        </p>
      </div>
      {loading ? (
        <p className="text-sm text-slate-500">Loading your orders...</p>
      ) : !orders.length ? (
        <p className="text-sm text-slate-500">
          You haven&apos;t placed any orders yet.
        </p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="card flex flex-col gap-3 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">
                  {order.id} •{" "}
                  <span className="text-xs font-normal text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </p>
                <p className="text-xs text-slate-600">
                  {order.items.length} items • Total: $
                  {order.total.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500">
                  {order.items
                    .slice(0, 2)
                    .map((i) => `${i.quantity}× ${i.name}`)
                    .join(" • ")}
                  {order.items.length > 2
                    ? ` • +${order.items.length - 2} more`
                    : ""}
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    order.status === "Preparing"
                      ? "bg-amber-50 text-amber-700"
                      : order.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {order.status}
                </span>
                <button
                  type="button"
                  onClick={() => handleReorder(order)}
                  className="btn-secondary text-xs"
                >
                  Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

