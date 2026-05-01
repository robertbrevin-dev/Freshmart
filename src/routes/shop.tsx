import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Filter, ShoppingBasket, Zap } from "lucide-react";
import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { CategoryIcon } from "@/components/catalog-icons";

type Search = { q?: string; cat?: string; express?: boolean; sort?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q : undefined,
    cat: typeof s.cat === "string" ? s.cat : undefined,
    express: s.express === true || s.express === "true",
    sort: typeof s.sort === "string" ? s.sort : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop fresh groceries — FreshCart" },
      { name: "description", content: "Browse fruits, vegetables, dairy, snacks, beverages and more. Delivered fast." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const search = useSearch({ from: "/shop" });
  const navigate = Route.useNavigate();
  const [sort, setSort] = useState(search.sort ?? "popular");

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.q) {
      const q = search.q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q));
    }
    if (search.cat) list = list.filter((p) => p.category === search.cat);
    if (search.express) list = list.filter((p) => p.deliveryMins <= 25);
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "speed": list.sort((a, b) => a.deliveryMins - b.deliveryMins); break;
      default: list.sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    }
    return list;
  }, [search, sort]);

  const setCat = (cat?: string) => navigate({ search: (s) => ({ ...s, cat }) });
  const toggleExpress = () => navigate({ search: (s) => ({ ...s, express: s.express ? undefined : true }) });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold md:text-4xl">
            {search.cat ? categories.find((c) => c.id === search.cat)?.name : search.q ? `Results for "${search.q}"` : "All products"}
          </h1>
          <p className="text-sm text-muted-foreground">{filtered.length} items · delivered in 20–40 min</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleExpress}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${search.express ? "bg-primary text-primary-foreground shadow-glow" : "border border-border bg-surface hover:border-primary"}`}
          >
            <Zap className="h-3.5 w-3.5" fill="currentColor" /> Express
          </button>
          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-full border border-border bg-surface py-2 pl-9 pr-8 text-xs font-semibold outline-none focus:border-primary"
            >
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="speed">Fastest delivery</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div className="scrollbar-hide -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        <Chip active={!search.cat} onClick={() => setCat(undefined)} label="All" />
        {categories.map((c) => (
          <Chip
            key={c.id}
            active={search.cat === c.id}
            onClick={() => setCat(c.id)}
            label={c.name}
            icon={<CategoryIcon id={c.id} className="h-3.5 w-3.5" />}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card py-16 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
            <ShoppingBasket className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-lg font-bold">Nothing matched</h3>
          <p className="text-sm text-muted-foreground">Try a different search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, label, icon }: { active: boolean; onClick: () => void; label: string; icon?: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${active ? "bg-foreground text-background" : "border border-border bg-surface hover:border-primary"}`}
    >
      {icon}
      {label}
    </button>
  );
}
