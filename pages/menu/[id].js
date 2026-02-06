import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { fetchFoodById } from "../../lib/api";
import QuantitySelector from "../../components/QuantitySelector";
import { useCart } from "../../context/CartContext";

export default function FoodDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError("");
    fetchFoodById(id)
      .then((data) => {
        if (!active) return;
        setItem(data);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Failed to load dish");
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleAdd = () => {
    if (!item) return;
    addItem(item, quantity);
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading dish...</p>;
  }

  if (error || !item) {
    return (
      <p className="text-sm text-slate-500">
        {error || "Dish not found. It may have been removed."}
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)] md:items-start">
      <div className="card overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-64 w-full object-cover md:h-80"
        />
      </div>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {item.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{item.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="badge bg-primary-50 text-primary-700">
            {item.category}
          </span>
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className="badge bg-slate-100 text-slate-700 text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-lg font-semibold text-slate-900">
          ${item.price.toFixed(2)}
        </p>
        <div className="flex items-center gap-4">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary text-sm"
          >
            Add to cart • ${(item.price * quantity).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}

