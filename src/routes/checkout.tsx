import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, CreditCard, MapPin, Smartphone, Zap } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/data";
import { ProductIcon } from "@/components/catalog-icons";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — FreshCart" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, deliveryFee, total, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<"address" | "delivery" | "payment">("address");
  const [method, setMethod] = useState<"mpesa" | "card">("mpesa");
  const [slot, setSlot] = useState("instant");
  const [placing, setPlacing] = useState(false);

  const place = async () => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1200));
    const orderId = `FC${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    clear();
    navigate({ to: "/order/$id", params: { id: orderId } });
  };

  if (items.length === 0 && !placing) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <button onClick={() => navigate({ to: "/shop" })} className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Shop now</button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1fr_400px] md:px-6 md:py-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold md:text-4xl">Checkout</h1>

        <Section step={1} active={step === "address"} done={step !== "address"} title="Delivery address" icon={<MapPin className="h-4 w-4" />}>
          <div className="space-y-3">
            <input className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Full name" defaultValue="Jane Wanjiku" />
            <input className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Street address, apartment" defaultValue="Westlands Rd, Apt 4B" />
            <div className="grid grid-cols-2 gap-3">
              <input className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="City" defaultValue="Nairobi" />
              <input className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Phone" defaultValue="+254 712 345 678" />
            </div>
            <button onClick={() => setStep("delivery")} className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Continue</button>
          </div>
        </Section>

        <Section step={2} active={step === "delivery"} done={step === "payment"} title="Delivery time" icon={<Zap className="h-4 w-4" />}>
          <div className="grid gap-2">
            {[
              { id: "instant", label: "Express", sub: "Arrives in 25 min", price: "Included" },
              { id: "1h", label: "Within 1 hour", sub: "Pick a relaxed window", price: "Free" },
              { id: "evening", label: "This evening, 6–8 PM", sub: "Scheduled slot", price: "Free" },
            ].map((s) => (
              <button key={s.id} onClick={() => setSlot(s.id)} className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${slot === s.id ? "border-primary bg-primary-soft" : "border-border bg-surface"}`}>
                <div>
                  <div className="text-sm font-bold">{s.label}</div>
                  <div className="text-xs text-muted-foreground">{s.sub}</div>
                </div>
                <div className="text-xs font-semibold text-primary">{s.price}</div>
              </button>
            ))}
            <button onClick={() => setStep("payment")} className="mt-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Continue</button>
          </div>
        </Section>

        <Section step={3} active={step === "payment"} done={false} title="Payment method" icon={<CreditCard className="h-4 w-4" />}>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setMethod("mpesa")} className={`flex items-center gap-3 rounded-2xl border p-4 text-left ${method === "mpesa" ? "border-primary bg-primary-soft" : "border-border bg-surface"}`}>
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-success"><Smartphone className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">M-Pesa</div>
                <div className="text-xs text-muted-foreground">Pay via STK push</div>
              </div>
            </button>
            <button onClick={() => setMethod("card")} className={`flex items-center gap-3 rounded-2xl border p-4 text-left ${method === "card" ? "border-primary bg-primary-soft" : "border-border bg-surface"}`}>
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-accent-foreground"><CreditCard className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-bold">Card</div>
                <div className="text-xs text-muted-foreground">Visa, Mastercard</div>
              </div>
            </button>
          </div>

          {method === "mpesa" ? (
            <div className="mt-4">
              <input className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="M-Pesa phone number" defaultValue="+254 712 345 678" />
            </div>
          ) : (
            <div className="mt-4 grid gap-3">
              <input className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Card number" defaultValue="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-3">
                <input className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="MM / YY" defaultValue="12 / 28" />
                <input className="rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary" placeholder="CVC" defaultValue="123" />
              </div>
            </div>
          )}

          <button
            onClick={place}
            disabled={placing}
            className="mt-5 w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-glow transition hover:scale-[1.01] disabled:opacity-60"
          >
            {placing ? "Placing order…" : `Place order · ${formatPrice(total)}`}
          </button>
        </Section>
      </div>

      <aside className="h-fit rounded-3xl border border-border bg-card p-5 shadow-card md:sticky md:top-24">
        <h2 className="text-lg font-extrabold">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-soft">
                <ProductIcon id={product.id} className="h-5 w-5 text-primary/80" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{product.name}</div>
                <div className="text-xs text-muted-foreground">{qty} × {formatPrice(product.price)}</div>
              </div>
              <div className="text-sm font-bold">{formatPrice(qty * product.price)}</div>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
          <Row label="Subtotal" value={formatPrice(subtotal)} />
          <Row label="Delivery" value={deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)} />
          <div className="flex justify-between border-t border-border pt-2 text-base font-extrabold">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span>{value}</span></div>;
}

function Section({ step, active, done, title, icon, children }: { step: number; active: boolean; done: boolean; title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`rounded-3xl border bg-card p-5 transition ${active ? "border-primary shadow-card" : "border-border"}`}>
      <div className="mb-4 flex items-center gap-3">
        <div className={`grid h-9 w-9 place-items-center rounded-xl ${done ? "bg-primary text-primary-foreground" : active ? "bg-primary-soft text-primary" : "bg-muted text-muted-foreground"}`}>
          {done ? <Check className="h-5 w-5" /> : icon}
        </div>
        <h3 className="text-base font-extrabold">{step}. {title}</h3>
      </div>
      {active && <div className="animate-slide-up">{children}</div>}
    </div>
  );
}
