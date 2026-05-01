import { Link } from "@tanstack/react-router";
import { Plus, Clock, Check } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice, type Product } from "@/lib/data";
import { ProductIcon } from "@/components/catalog-icons";

export function ProductCard({ product }: { product: Product }) {
  const { add, lastAdded } = useCart();
  const justAdded = lastAdded === product.id;
  const low = product.stock <= 10;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-card transition hover:-translate-y-0.5 hover:shadow-glow">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-primary-soft">
          <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-110">
            <ProductIcon id={product.id} className="h-16 w-16 text-primary/80" strokeWidth={1.6} />
          </div>
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[11px] font-semibold backdrop-blur">
            <Clock className="h-3 w-3 text-primary" />
            {product.deliveryMins}m
          </div>
          {low && (
            <div className="absolute right-2 top-2 rounded-full bg-destructive/95 px-2 py-1 text-[11px] font-semibold text-destructive-foreground">
              Only {product.stock} left
            </div>
          )}
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <Link to="/product/$id" params={{ id: product.id }} className="block">
          <h3 className="line-clamp-1 text-sm font-bold">{product.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{product.unit}</p>
        </Link>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-extrabold">{formatPrice(product.price)}</span>
          <button
            onClick={() => add(product)}
            className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition hover:scale-110 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            {justAdded ? <Check className="h-4 w-4 animate-pop" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
