import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, ShoppingBag } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { BOOKS } from "../lib/site-data";
import cover101 from "../assets/books/101-love-codes.jpg";
import cover30 from "../assets/books/30-red-flags.jpg";
import cover50 from "../assets/books/50-questions.jpg";
import coverUnlocked from "../assets/books/the-unlocked.jpg";
import coverHeartbreak from "../assets/books/heartbreak-wholeness.jpg";
import cover7 from "../assets/books/7-foundations.jpg";

const COVER_MAP: Record<string, string> = {
  "101-love-codes": cover101,
  "30-red-flags": cover30,
  "50-questions": cover50,
  "the-unlocked": coverUnlocked,
  "heartbreak-wholeness": coverHeartbreak,
  "7-foundations": cover7,
};

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Books & Shop, Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Shop books by Praise Iworima, companions to every stage of The Relationship Roadmap™. Secure checkout via Paystack or Flutterwave.",
      },
      { property: "og:title", content: "Books & Shop, Life & Relationship Matters" },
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
          <div className="eyebrow">The Relationship Roadmap™</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            One Roadmap. Six Books. A Lifetime of Wiser Decisions.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            You're not buying six books, you're beginning one transformational journey. Each book is a stage of The Relationship Roadmap™, from preparing yourself for love to building a marriage that lasts.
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
          {visible.map((b) => {
            const cover = b.coverKey ? COVER_MAP[b.coverKey] : undefined;
            return (
              <article
                key={b.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition hover:shadow-elegant"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-br from-primary/90 to-primary text-primary-foreground">
                  {cover ? (
                    <img
                      src={cover}
                      alt={`${b.title} book cover`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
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
                  )}
                  <div className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
                    Stage {b.stage} · {b.stageName}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-serif text-xl leading-tight text-foreground">{b.title}</h2>
                  <p className="mt-2 font-serif text-base italic text-primary">{b.tagline}</p>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{b.description}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="font-serif text-xl text-foreground">{formatNaira(b.price)}</div>
                    <a
                      href={b.selarUrl ?? "https://selar.com"}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
