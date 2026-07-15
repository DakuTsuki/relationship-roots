import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { SERVICES } from "../lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Relationship education, coaching, speaking engagements, workshops, books, and online learning by Life & Relationship Matters.",
      },
      { property: "og:title", content: "Services — Life & Relationship Matters" },
      { property: "og:description", content: "Wisdom, delivered every way you learn — coaching, courses, books, and speaking." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-prose text-center">
          <div className="eyebrow">Our Services</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Wisdom, delivered every way you learn.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From private coaching to keynote workshops, we meet you where you are — and walk with you to where you're going.
          </p>
        </div>
      </section>
      <section className="container-prose py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-7 shadow-soft/50">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-2xl">{s.icon}</div>
              <h2 className="mt-5 font-serif text-xl text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-[2rem] bg-primary p-10 text-primary-foreground md:p-14">
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl">Ready to work together?</h2>
              <p className="mt-3 text-primary-foreground/75">
                Bring the message of Life &amp; Relationship Matters to your church, school, or organization — or begin one-on-one coaching today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link to="/contact" className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground">
                Book a Session
              </Link>
              <Link to="/roadmap" className="rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground">
                See The Roadmap™
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
