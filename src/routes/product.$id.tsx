import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Clock, Minus, Plus, Shield, Truck } from "lucide-react";
import { useState } from "react";
import { formatPrice, products } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/ProductCard";
import { ProductIcon } from "@/components/catalog-icons";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.product.name} — FreshCart` : "Product" },
      { name: "description", content: loaderData?.product.description ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-md py-24 text-center">
      <h2 className="text-2xl font-bold">Product not found</h2>
      <Link to="/shop" className="mt-4 inline-block text-primary underline">Back to shop</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-md py-24 text-center">
      <p className="text-destructive">{error.message}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);

  const fbt = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const low = product.stock <= 10;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-10">
      <Link to="/shop" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-primary-soft">
          <div className="absolute inset-0 grid place-items-center">
            <ProductIcon id={product.id} className="h-44 w-44 text-primary/70 md:h-56 md:w-56" strokeWidth={1.5} />
          </div>
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-bold backdrop-blur">
            <Clock className="h-3.5 w-3.5 text-primary" /> {product.deliveryMins} min delivery
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-xs font-bold uppercase tracking-wide text-primary">{product.category}</div>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">{product.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{product.unit}</p>

          <div className="mt-4 flex items-end gap-3">
            <span className="text-4xl font-extrabold">{formatPrice(product.price)}</span>
            {low && <span className="rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-bold text-destructive">Only {product.stock} left</span>}
            {!low && <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary"><Check className="h-3 w-3" /> In stock</span>}
          </div>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-muted p-1.5">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-background shadow-soft"><Minus className="h-4 w-4" /></button>
              <span className="min-w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={() => { add(product, qty); setOpen(true); }}
              className="flex-1 rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01]"
            >
              Add to cart · {formatPrice(product.price * qty)}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Feature icon={<Truck className="h-4 w-4" />} title="Free over KSh 1,500" subtitle="Same-hour delivery" />
            <Feature icon={<Shield className="h-4 w-4" />} title="Freshness guarantee" subtitle="Or your money back" />
          </div>
        </div>
      </div>

      {fbt.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-4 text-2xl font-extrabold">Frequently bought together</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {fbt.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Feature({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">{icon}</div>
      <div>
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs text-muted-foreground">{subtitle}</div>
      </div>
    </div>
  );
}
