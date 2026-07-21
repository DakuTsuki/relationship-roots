import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import founderImg from "../assets/founder.jpg";
import { CORE_VALUES } from "../lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Praise Iworima | Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Meet Praise Iworima, relationship educator, author, and speaker. Founder of Life & Relationship Matters and creator of The Relationship Roadmap™.",
      },
      { property: "og:title", content: "About Praise Iworima" },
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
              <div className="eyebrow">Meet The Founder</div>
              <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground md:text-5xl">
                Meet Praise Iworima
              </h1>
              <p className="mt-3 text-sm uppercase tracking-widest text-muted-foreground">
                Relationship Educator · Author · Speaker
              </p>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  For over 20 years, Praise Iworima has experienced the realities of
                  building a marriage, leading people, and helping others navigate
                  important life decisions.
                </p>
                <p>
                  With a background in engineering leadership and a Master's degree in
                  Engineering Management from Northumbria University, she brings a unique
                  approach to relationships, combining structure, wisdom, practical tools,
                  and compassionate conversations.
                </p>
                <p>
                  She is the founder of Life &amp; Relationship Matters and creator of The
                  Relationship Roadmap™, a framework designed to help individuals and
                  couples build healthier relationships through intentional growth and
                  wiser decisions.
                </p>
                <p>
                  As former host of "Praiselife Line," Praise has guided thousands of
                  listeners through honest, practical conversations most of us were never
                  taught, and is currently developing the Life &amp; Relationship Matters
                  Academy, a home for structured, transformational learning.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Invite Praise To Speak
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gold/25 blur-2xl" />
              <img
                src={founderImg}
                alt="Portrait of Praise Iworima"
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
              To raise a generation of people who build healthier relationships, make
              wiser decisions, and create families that flourish for generations.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="eyebrow">Our Mission</div>
            <p className="mt-4 font-serif text-2xl leading-snug text-foreground">
              To equip individuals, couples, and communities with practical wisdom,
              transformational teaching, and proven relationship frameworks that inspire
              lasting growth in love, marriage, and life.
            </p>
          </div>
        </div>
        <div className="mt-6 rounded-3xl border border-gold/40 bg-gold/10 p-8 text-center">
          <div className="eyebrow text-primary">Our Brand Promise</div>
          <p className="mt-3 font-serif text-2xl italic text-foreground">
            Every healthy relationship begins with one wise decision.
          </p>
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
