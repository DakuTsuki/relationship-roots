import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, ShoppingBag } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { BOOKS } from "../lib/site-data";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Books & Shop — Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Shop books by Engr. Praise Iworima — companions to every stage of The Relationship Roadmap™. Secure checkout via Paystack or Flutterwave.",
      },
      { property: "og:title", content: "Books & Shop — Life & Relationship Matters" },
      { property: "og:description", content: "Six books. One roadmap. Wisdom for every stage of love, marriage, and healing." },
    ],
  }),
  component: Books,
});

function formatNaira(n: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
}

function Books() {
  const stages = useMemo(() => ["All", ...Array.from(new Set(BOOKS.map((b) => b.stageName)))], []);
  const [filter, setFilter] = useState<string>("All");
  const visible = filter === "All" ? BOOKS : BOOKS.filter((b) => b.stageName === filter);

  return (
    <SiteLayout>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-prose text-center">
          <div className="eyebrow">Books &amp; Shop</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Wisdom, in your hands.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every book maps to a stage of The Relationship Roadmap™. Read them in order, or start where you are.
          </p>
        </div>
      </section>

      <section className="container-prose py-16">
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {stages.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-widest transition ${
                filter === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/70 hover:bg-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((b) => (
            <article
              key={b.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft/60 transition hover:shadow-elegant"
            >
              <div className="relative aspect-[3/4] w-full bg-gradient-to-br from-primary/90 to-primary text-primary-foreground">
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    <span>Stage {b.stage}</span>
                    <span>{b.stageName}</span>
                  </div>
                  <div>
                    <BookOpen className="mb-4 h-6 w-6 text-gold" />
                    <h2 className="font-serif text-2xl leading-tight">{b.title}</h2>
                    <div className="mt-3 h-px w-10 bg-gold" />
                    <p className="mt-3 text-xs text-primary-foreground/80">by Praise Iworima</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-serif text-lg text-foreground">{b.tagline}</p>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{b.description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <div className="font-serif text-xl text-foreground">{formatNaira(b.price)}</div>
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    onClick={() => alert("Checkout integration (Paystack / Flutterwave) — add API keys in src/lib/payments.ts")}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Buy Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-dashed border-border bg-secondary/40 p-6 text-sm text-muted-foreground">
          <strong className="text-foreground">Payment setup:</strong> Add your Paystack or
          Flutterwave public/secret keys and swap the placeholder{" "}
          <code className="rounded bg-background px-1 py-0.5 text-xs">Buy Now</code> handler with a
          real checkout call. Book cover images can be dropped into{" "}
          <code className="rounded bg-background px-1 py-0.5 text-xs">src/assets/books/</code> and
          referenced from <code className="rounded bg-background px-1 py-0.5 text-xs">src/lib/site-data.ts</code>.
        </div>
      </section>
    </SiteLayout>
  );
}
