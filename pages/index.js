import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Timer } from "lucide-react";
import { fetchMenu } from "../lib/api";
import FoodCard from "../components/FoodCard";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchMenu()
      .then((items) => {
        if (!active) return;
        setFeatured(items.slice(0, 3));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-[1.2fr,1fr] md:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
            Fresh food delivered under 30 minutes
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Craving something{" "}
            <span className="text-primary-600">delicious</span>? Order it in a
            tap.
          </h1>
          <p className="max-w-xl text-sm text-slate-600 sm:text-base">
            Discover curated dishes from your favorite restaurant. Easy
            checkout, real-time order status, and a smooth mobile-first
            experience.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/menu" className="btn-primary inline-flex items-center">
              Browse menu
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/profile/orders" className="btn-secondary">
              View past orders
            </Link>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-xs sm:text-sm">
            <div>
              <dt className="text-slate-500">Delivery time</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                <span className="inline-flex items-center gap-1">
                  <Timer className="h-3.5 w-3.5 text-primary-500" /> 20-30 min
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Location</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-primary-500" /> Downtown
                  & suburbs
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Rating</dt>
              <dd className="mt-1 font-semibold text-slate-900">4.8 / 5</dd>
            </div>
          </dl>
        </div>
        <div className="card relative overflow-hidden">
          <img
            src="https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Food collage"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10" />
          <div className="absolute bottom-4 left-4 right-4 space-y-2 text-sm text-white">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-200">
              Tonight&apos;s picks
            </p>
            <p className="text-lg font-semibold">
              Handpicked dishes for a cozy night in.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Featured dishes
          </h2>
          <Link
            href="/menu"
            className="text-xs font-medium text-primary-600 hover:text-primary-700"
          >
            View full menu
          </Link>
        </div>
        {loading ? (
          <p className="text-sm text-slate-500">Loading menu...</p>
        ) : !featured.length ? (
          <p className="text-sm text-slate-500">
            No dishes available right now.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {featured.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

