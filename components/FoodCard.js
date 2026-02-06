import Link from "next/link";
import { Star } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function FoodCard({ item }) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item, 1);
  };

  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <Link href={`/menu/${item.id}`} className="relative block">
        <img
          src={item.image}
          alt={item.name}
          className="h-44 w-full object-cover"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] text-white backdrop-blur">
          <Star className="h-3 w-3 text-yellow-400" />
          <span>4.7</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {item.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs text-slate-500">
              {item.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-800">
            ${item.price.toFixed(2)}
          </span>
        </div>
        {item.tags?.length ? (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="badge bg-primary-50 text-[10px] text-primary-700"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <button
          type="button"
          onClick={handleAdd}
          className="btn-primary mt-1 w-full text-xs"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

