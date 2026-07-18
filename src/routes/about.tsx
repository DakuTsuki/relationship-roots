import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import founderAsset from "../assets/founder.jpg.asset.json";
const founderImg = founderAsset.url;
import { CORE_VALUES } from "../lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Engr. Praise Iworima | Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Meet Engr. Praise Iworima — engineer, relationship educator, speaker, and author with over 20 years of marriage and 15+ years in leadership.",
      },
      { property: "og:title", content: "About — Engr. Praise Iworima" },
      { property: "og:description", content: "The story, mission, and values behind Life & Relationship Matters." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="bg-cream">
        <div className="container-prose py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <div className="eyebrow">About the Founder</div>
              <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground md:text-5xl">
                Engr. Praise Iworima
              </h1>
              <p className="mt-3 text-sm uppercase tracking-widest text-muted-foreground">
                Founder · Relationship Educator · Speaker · Author
              </p>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Praise Iworima has spent over 15 years as an electrical engineer in
                  Nigeria's power sector, leading with precision, integrity, and a deep
                  love for building things that last. He holds a Master's degree in
                  Engineering Management from Northumbria University in the United Kingdom.
                </p>
                <p>
                  Alongside his engineering career, he has spent more than two decades
                  studying and living the principles of healthy relationships. As the
                  former host of “Praiselife Line,” he has guided thousands of listeners
                  through the honest, practical conversations most of us were never taught.
                </p>
                <p>
                  Married for over 20 years, Praise is currently developing the Life &amp;
                  Relationship Matters Academy — a home for structured, transformational
                  learning on love, marriage, and personal growth.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Invite Praise to Speak
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gold/25 blur-2xl" />
              <img
                src={founderImg}
                alt="Portrait of Engr. Praise Iworima"
                width={900}
                height={1100}
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-elegant"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-prose py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="eyebrow">Our Vision</div>
            <p className="mt-4 font-serif text-2xl leading-snug text-foreground">
              A generation equipped with the wisdom to build healthy, lasting, and fulfilling relationships.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="eyebrow">Our Mission</div>
            <p className="mt-4 font-serif text-2xl leading-snug text-foreground">
              To educate, coach, and inspire wiser decisions in love, marriage, and life.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-20">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow">Core Values</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">What we stand on.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((v, i) => (
              <div key={v} className="rounded-2xl border border-border bg-background p-6">
                <div className="font-serif text-3xl text-primary">{String(i + 1).padStart(2, "0")}</div>
                <div className="mt-2 font-serif text-xl text-foreground">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
