import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X, Sparkles } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice, products } from "@/lib/data";
import { useMemo } from "react";
import { ProductIcon } from "@/components/catalog-icons";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, deliveryFee, total, count } = useCart();
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    const inCart = new Set(items.map((i) => i.product.id));
    const cats = new Set(items.map((i) => i.product.category));
    return products
      .filter((p) => !inCart.has(p.id) && (cats.has(p.category) || p.popular))
      .slice(0, 4);
  }, [items]);

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold">Your cart</h2>
            <p className="text-xs text-muted-foreground">{count} {count === 1 ? "item" : "items"} · ~25 min delivery</p>
          </div>
          <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-primary-soft">
              <ShoppingBag className="h-9 w-9 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground">Add fresh groceries and we'll deliver in 25 minutes.</p>
            <button
              onClick={() => { setOpen(false); navigate({ to: "/shop" }); }}
              className="mt-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Start shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {items.map(({ product, qty }) => (
                  <li key={product.id} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-primary-soft">
                      <ProductIcon id={product.id} className="h-7 w-7 text-primary/80" strokeWidth={1.7} />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold leading-tight">{product.name}</h4>
                          <p className="text-xs text-muted-foreground">{product.unit}</p>
                        </div>
                        <button onClick={() => remove(product.id)} className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <span className="text-sm font-extrabold">{formatPrice(product.price * qty)}</span>
                        <div className="flex items-center gap-2 rounded-full bg-muted p-1">
                          <button onClick={() => setQty(product.id, qty - 1)} className="grid h-7 w-7 place-items-center rounded-full bg-background shadow-soft">
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-bold">{qty}</span>
                          <button onClick={() => setQty(product.id, qty + 1)} className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft">
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {suggestions.length > 0 && (
                <div className="mt-6">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary" /> You might also need
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {suggestions.map((p) => (
                      <div key={p.id} className="rounded-xl border border-border bg-card p-2 transition hover:border-primary">
                        <SuggestAdd id={p.id} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border bg-surface px-5 py-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? <span className="font-semibold text-primary">FREE</span> : formatPrice(deliveryFee)}</span>
                </div>
                {subtotal < 1500 && (
                  <p className="text-xs text-muted-foreground">Add {formatPrice(1500 - subtotal)} more for free delivery.</p>
                )}
                <div className="flex justify-between border-t border-border pt-2 text-base font-extrabold">
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>
              <button
                onClick={() => { setOpen(false); navigate({ to: "/checkout" }); }}
                className="mt-4 w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01] active:scale-[0.99]"
              >
                Checkout · {formatPrice(total)}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

function SuggestAdd({ id }: { id: string }) {
  const { add } = useCart();
  const p = products.find((x) => x.id === id)!;
  return (
    <span onClick={(e) => { e.preventDefault(); add(p); }} className="flex w-full items-center gap-2">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary-soft">
        <ProductIcon id={p.id} className="h-4 w-4 text-primary/80" strokeWidth={1.8} />
      </span>
      <span className="flex-1 overflow-hidden">
        <span className="block truncate text-xs font-semibold">{p.name}</span>
        <span className="block text-[11px] text-muted-foreground">{formatPrice(p.price)}</span>
      </span>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground"><Plus className="h-3.5 w-3.5" /></span>
    </span>
  );
}
