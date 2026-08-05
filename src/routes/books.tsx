import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, ShoppingBag } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { BOOKS, COLLECTION_URL } from "../lib/site-data";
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
      { title: "The Relationship Roadmap™ Collection | Books & Shop" },
      {
        name: "description",
        content:
          "One roadmap. Six books. A lifetime of wiser decisions. Walk the six stages of The Relationship Roadmap™ by Praise Iworima, from preparing for love to building a marriage that lasts.",
      },
      { property: "og:title", content: "The Relationship Roadmap™ Collection" },
      {
        property: "og:description",
        content: "You're not buying six books. You're beginning one transformational journey.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Books,
});

function formatNaira(n: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
}

const JOURNEY_OUTCOMES = [
  "Make wiser relationship choices",
  "Prepare for a stronger marriage",
  "Improve communication and connection",
  "Heal from heartbreak and move forward",
];

function Books() {
  return (
    <SiteLayout>
      {/* Journey hero */}
      <section className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container-prose grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The Relationship Roadmap™ Collection
            </div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] md:text-5xl">
              One Roadmap. Six Books. A Lifetime Of Wiser Decisions.
            </h1>
            <p className="mt-5 max-w-xl text-primary-foreground/80">
              This is not a bookshelf, it is a journey. Each book is one stage of The
              Relationship Roadmap™, taking you from understanding yourself, through
              discerning, deciding, communicating and healing, all the way to building a
              marriage that lasts.
            </p>
            <p className="mt-4 font-serif text-lg italic text-gold">
              You're not buying six books. You're beginning one transformational journey.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {JOURNEY_OUTCOMES.map((o) => (
                <li key={o} className="flex items-start gap-2 text-sm text-primary-foreground/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
                    <Check className="h-3 w-3" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={COLLECTION_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90"
              >
                Get The Full Collection
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#stage-1"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10"
              >
                Start With Stage One
              </a>
            </div>
          </div>

          {/* Stacked covers */}
          <div className="grid grid-cols-3 gap-3">
            {BOOKS.map((b) => {
              const cover = b.coverKey ? COVER_MAP[b.coverKey] : undefined;
              return cover ? (
                <img
                  key={b.slug}
                  src={cover}
                  alt={`${b.title} book cover`}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-xl object-cover shadow-elegant"
                />
              ) : (
                <div
                  key={b.slug}
                  className="grid aspect-[3/4] w-full place-items-center rounded-xl border border-primary-foreground/20 bg-primary-foreground/5"
                >
                  <BookOpen className="h-6 w-6 text-gold" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stage rail */}
      <section className="border-b border-border bg-cream">
        <div className="container-prose flex flex-wrap items-center justify-center gap-2 py-6">
          {BOOKS.map((b) => (
            <a
              key={b.slug}
              href={`#stage-${b.stage}`}
              className="rounded-full border border-border bg-background px-4 py-2 text-xs font-medium uppercase tracking-widest text-foreground/70 transition hover:border-primary hover:text-primary"
            >
              {b.stage}. {b.stageName}
            </a>
          ))}
        </div>
      </section>

      {/* The journey, stage by stage */}
      <section className="container-prose py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">The Journey</div>
          <h2 className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
            Six Stages. Follow Them In Order, Or Start Where You Are.
          </h2>
        </div>

        <ol className="mt-16 space-y-16 md:space-y-24">
          {BOOKS.map((b, i) => {
            const cover = b.coverKey ? COVER_MAP[b.coverKey] : undefined;
            const flipped = i % 2 === 1;
            return (
              <li
                key={b.slug}
                id={`stage-${b.stage}`}
                className="scroll-mt-24 grid gap-10 md:grid-cols-2 md:items-center"
              >
                <div className={`relative ${flipped ? "md:order-2" : ""}`}>
                  <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/10 blur-2xl" />
                  {cover ? (
                    <img
                      src={cover}
                      alt={`${b.title} book cover`}
                      loading="lazy"
                      className="mx-auto aspect-[3/4] w-full max-w-sm rounded-3xl object-cover shadow-elegant"
                    />
                  ) : (
                    <div className="mx-auto flex aspect-[3/4] w-full max-w-sm flex-col justify-between rounded-3xl bg-gradient-to-br from-primary/90 to-primary p-8 text-primary-foreground shadow-elegant">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        Stage {b.stage} · {b.stageName}
                      </span>
                      <div>
                        <BookOpen className="mb-4 h-6 w-6 text-gold" />
                        <h3 className="font-serif text-2xl leading-tight">{b.title}</h3>
                        <div className="mt-3 h-px w-10 bg-gold" />
                        <p className="mt-3 text-xs text-primary-foreground/80">by Praise Iworima</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className={flipped ? "md:order-1" : ""}>
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-primary/25 bg-accent font-serif text-xl text-primary">
                      {String(b.stage).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        Stage {b.stage}, {b.stageName}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{b.stagePromise}</p>
                    </div>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl leading-tight text-foreground md:text-3xl">
                    {b.title}
                  </h3>
                  <p className="mt-2 font-serif text-lg italic text-primary">{b.tagline}</p>
                  <p className="mt-4 text-muted-foreground">{b.description}</p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <div className="font-serif text-2xl text-foreground">{formatNaira(b.price)}</div>
                    <a
                      href={b.selarUrl ?? COLLECTION_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Get Stage {b.stage}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Collection CTA */}
      <section className="container-prose pb-24">
        <div className="rounded-[2rem] bg-cream p-10 text-center md:p-16">
          <div className="eyebrow">The Complete Journey</div>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
            Walk All Six Stages With The Full Collection.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Wherever you are, single, dating, engaged, married, or rebuilding after a
            difficult season, there is a stage designed for your journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={COLLECTION_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Explore The Collection
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/roadmap"
              className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
            >
              See How The Roadmap Works
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
