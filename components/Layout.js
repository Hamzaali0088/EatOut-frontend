import Link from "next/link";
import { useRouter } from "next/router";
import { ShoppingBag, User, UtensilsCrossed } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { items } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="container-layout flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-white shadow-soft">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              EatOut
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/menu"
              className={`hidden rounded-full px-3 py-1.5 font-medium transition hover:bg-slate-100 sm:inline ${
                router.pathname.startsWith("/menu")
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-600"
              }`}
            >
              Menu
            </Link>
            <Link
              href="/profile/orders"
              className={`hidden rounded-full px-3 py-1.5 font-medium transition hover:bg-slate-100 sm:inline ${
                router.pathname.startsWith("/profile")
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-600"
              }`}
            >
              My Orders
            </Link>
            <Link
              href="/cart"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-primary-500 hover:text-primary-600"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary-500 px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href={user ? "/profile/orders" : "/login"}
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm transition hover:border-primary-500 hover:text-primary-600 sm:inline-flex"
            >
              <User className="h-4 w-4" />
              <span>{user ? user.name : "Sign in"}</span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 pb-10 pt-6">
        <div className="container-layout">{children}</div>
      </main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} EatOut. All rights reserved.
      </footer>
    </div>
  );
}

