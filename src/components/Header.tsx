import { Link, useNavigate } from "@tanstack/react-router";
import { MapPin, Search, ShoppingBag, Zap } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export function Header() {
  const { count, setOpen } = useCart();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6 md:px-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
            <Zap className="h-5 w-5" fill="currentColor" />
          </div>
          <span className="text-lg font-extrabold tracking-tight hidden sm:block">FreshCart</span>
        </Link>

        <button className="hidden md:flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">Deliver to</span>
          <span className="font-semibold">Westlands · 25 min</span>
        </button>

        <form
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/shop", search: { q, cat: undefined } as never }); }}
          className="flex-1"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search avocados, milk, bread…"
              className="w-full rounded-full border border-border bg-surface py-2.5 pl-11 pr-4 text-sm shadow-soft outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </form>

        <button
          onClick={() => setOpen(true)}
          className="relative grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow transition hover:scale-105 active:scale-95"
          aria-label="Open cart"
        >
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground animate-pop">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
