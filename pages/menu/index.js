import { useEffect, useState } from "react";
import { fetchMenu } from "../../lib/api";
import FoodCard from "../../components/FoodCard";

const CATEGORIES = ["All", "Pizza", "Burgers", "Pasta", "Salads"];

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchMenu({ category, search })
      .then((data) => {
        if (!active) return;
        setItems(data);
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [category, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Our menu</h1>
          <p className="mt-1 text-sm text-slate-500">
            Choose from a curated selection of dishes and sides.
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? "bg-primary-500 text-white shadow-soft"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="sm:w-56">
            <input
              type="search"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input text-xs"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading menu...</p>
      ) : !items.length ? (
        <p className="text-sm text-slate-500">
          No dishes found. Try another filter.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

