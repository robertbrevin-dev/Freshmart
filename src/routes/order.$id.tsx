import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock, MapPin, Package, PartyPopper, Truck } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/order/$id")({
  head: () => ({ meta: [{ title: "Order confirmed — FreshCart" }] }),
  component: OrderPage,
});

const STAGES = [
  { id: "processing", label: "Order received", icon: Check, mins: 0 },
  { id: "preparing", label: "Preparing your order", icon: Package, mins: 5 },
  { id: "ontheway", label: "On the way", icon: Truck, mins: 12 },
  { id: "delivered", label: "Delivered", icon: PartyPopper, mins: 25 },
];

function OrderPage() {
  const { id } = Route.useParams();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // Speed up simulation: each "minute" passes in 4 seconds
  const simMins = Math.floor(elapsed / 4);
  const currentIdx = STAGES.reduce((acc, s, i) => (simMins >= s.mins ? i : acc), 0);
  const eta = Math.max(0, 25 - simMins);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <div className="rounded-[2.5rem] border border-border bg-card p-8 shadow-card md:p-12">
        <div className="text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow animate-pop">
            <Check className="h-8 w-8" strokeWidth={3} />
          </div>
          <h1 className="mt-5 text-3xl font-extrabold md:text-4xl">Order confirmed!</h1>
          <p className="mt-2 text-muted-foreground">Order <span className="font-bold text-foreground">#{id}</span> · Thank you for shopping with FreshCart.</p>
        </div>

        <div className="mt-8 rounded-3xl bg-primary-soft p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wide text-primary">
            <Clock className="h-4 w-4" /> Estimated arrival
          </div>
          <div className="mt-1 text-4xl font-extrabold text-primary">
            {currentIdx === 3 ? "Delivered!" : `${eta} min`}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{currentIdx === 3 ? "Enjoy your groceries" : "Your rider is on the move"}</p>
        </div>

        {/* Mock map */}
        <div className="relative mt-6 h-44 overflow-hidden rounded-3xl bg-mesh">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,oklch(0.92_0.04_145)_0,transparent_60%)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 180" preserveAspectRatio="none">
            <path d="M 30 140 Q 120 60, 210 100 T 370 40" stroke="oklch(0.58 0.17 148)" strokeWidth="3" strokeDasharray="6 6" fill="none" />
          </svg>
          <div className="absolute left-[6%] top-[75%] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-foreground text-background shadow-glow">
            <Truck className="h-5 w-5" />
          </div>
          <div className="absolute right-[6%] top-[20%] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
            <MapPin className="h-5 w-5" />
          </div>
        </div>

        <ol className="mt-8 space-y-3">
          {STAGES.map((s, i) => {
            const active = i === currentIdx;
            const done = i < currentIdx;
            const Icon = s.icon;
            return (
              <li key={s.id} className={`flex items-center gap-3 rounded-2xl border p-3 transition ${active ? "border-primary bg-primary-soft" : done ? "border-border" : "border-border opacity-60"}`}>
                <div className={`grid h-9 w-9 place-items-center rounded-xl ${done || active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 text-sm font-bold">{s.label}</div>
                {active && <div className="text-xs font-semibold text-primary">In progress</div>}
                {done && <Check className="h-4 w-4 text-primary" />}
              </li>
            );
          })}
        </ol>

        <Link to="/" className="mt-8 block w-full rounded-full bg-foreground py-3.5 text-center text-sm font-bold text-background transition hover:scale-[1.01]">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
