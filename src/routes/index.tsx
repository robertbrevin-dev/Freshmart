import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Sparkles, TrendingUp, Zap, Truck } from "lucide-react";
import heroImg from "@/assets/hero-groceries.jpg";
import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { CategoryIcon } from "@/components/catalog-icons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FreshCart — Groceries delivered in 25 minutes" },
      { name: "description", content: "Smart grocery delivery in under 30 minutes. Fresh produce, dairy, snacks, and household essentials." },
      { property: "og:title", content: "FreshCart — Groceries delivered in 25 minutes" },
      { property: "og:description", content: "Smart grocery delivery in under 30 minutes." },
    ],
  }),
  component: Home,
});

function Home() {
  const buyAgain = products.filter((p) => ["p7", "p2", "p20", "p18"].includes(p.id));
  const recommended = products.filter((p) => p.popular).slice(0, 6);
  const trending = products.filter((p) => p.trending).slice(0, 6);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-6 md:px-6 md:py-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-primary">
              <Zap className="h-3.5 w-3.5" fill="currentColor" /> Express delivery · 20–30 min
            </div>
            <h1 className="text-balance text-5xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl">
              Fresh groceries.<br />
              <span className="text-primary">In 25 minutes.</span>
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Smart shopping with AI recommendations and same-hour delivery. Skip the store, save your time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-105"
              >
                Shop now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/shop"
                search={{ express: true } as never}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-bold transition hover:border-primary"
              >
                <Zap className="h-4 w-4 text-primary" fill="currentColor" /> Express only
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Free over KSh 1,500</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> 7am – 11pm</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[3rem] bg-mesh blur-2xl opacity-70" />
            <img
              src={heroImg}
              alt="Fresh produce delivered to your door"
              width={1536}
              height={1024}
              className="relative z-10 aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-glow"
            />
            <div className="absolute -bottom-4 -left-4 z-20 flex items-center gap-3 rounded-2xl bg-background p-3 shadow-glow animate-slide-up">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Zap className="h-5 w-5" fill="currentColor" /></div>
              <div>
                <div className="text-xs text-muted-foreground">Next delivery</div>
                <div className="text-sm font-extrabold">Arriving in 22 min</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionTitle title="Shop by category" />
        <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/shop"
              search={{ cat: c.id } as never}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center transition hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl transition group-hover:scale-110" style={{ background: c.color }}>
                <CategoryIcon id={c.id} className="h-7 w-7 text-foreground/80" strokeWidth={1.8} />
              </div>
              <span className="text-xs font-bold">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <Row title="Buy again" icon={<Clock className="h-4 w-4" />} items={buyAgain} />
      <Row title="Recommended for you" icon={<Sparkles className="h-4 w-4" />} items={recommended} />
      <Row title="Trending near you" icon={<TrendingUp className="h-4 w-4" />} items={trending} />
    </div>
  );
}

function SectionTitle({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="flex items-center gap-2 text-2xl font-extrabold md:text-3xl">
        {icon && <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-soft text-primary">{icon}</span>}
        {title}
      </h2>
      <Link to="/shop" className="text-sm font-semibold text-primary hover:underline">See all</Link>
    </div>
  );
}

function Row({ title, icon, items }: { title: string; icon: React.ReactNode; items: typeof products }) {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
      <SectionTitle title={title} icon={icon} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
