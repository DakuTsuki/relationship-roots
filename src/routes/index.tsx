import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles, Mic } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import heroImg from "../assets/hero.jpg";
import founderImg from "../assets/founder.jpg";
import leadCoachImg from "../assets/lead-coach.jpg";
import {
  SERVICES,
  ROADMAP,
  AUDIENCE_SEGMENTS,
  WHY_US,
  SPEAKING_TOPICS,
  SPEAKING_VENUES,
  COLLECTION_URL,
} from "../lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Life & Relationship Matters | Build Relationships That Last" },
      {
        name: "description",
        content:
          "Healthy relationships don't happen by accident. Life & Relationship Matters helps individuals, couples, and families build healthier relationships and make wiser decisions through practical teaching and proven frameworks.",
      },
      { property: "og:title", content: "Life & Relationship Matters" },
      {
        property: "og:description",
        content: "Every healthy relationship begins with one wise decision.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-prose grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="eyebrow">Life &amp; Relationship Matters</div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-[3.5rem]">
              Healthy Relationships Don't Happen By Accident.{" "}
              <span className="text-primary">They Are Built With Wisdom.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Life &amp; Relationship Matters helps individuals, couples, and families
              build healthier relationships, make wiser decisions, and create a more
              fulfilling life through practical teaching, honest conversations, and
              proven relationship frameworks.
            </p>
            <p className="mt-4 max-w-lg font-serif text-lg italic text-foreground/80">
              Because every healthy relationship begins with one wise decision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Explore The Relationship Roadmap™
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
              >
                Book Praise To Speak
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gold/25 blur-2xl" />
            <img
              src={heroImg}
              alt="Two people sharing a warm conversation over coffee"
              width={1600}
              height={1200}
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-elegant"
            />
            <div className="absolute -bottom-6 -left-6 hidden max-w-[240px] rounded-2xl bg-background p-5 shadow-soft sm:block">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">6 Stages</span>
              </div>
              <div className="mt-2 font-serif text-lg leading-snug text-foreground">
                One journey to a relationship that lasts.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container-prose py-20 text-center">
        <div className="eyebrow">Welcome</div>
        <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl leading-tight text-foreground sm:text-4xl">
          Relationships Are Built, Not Found.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          Every relationship journey has a next wise step. Whether you are preparing for
          love, navigating dating, strengthening your marriage, rebuilding after
          heartbreak, or simply becoming a better version of yourself, you need more than
          feelings, you need wisdom.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          At Life &amp; Relationship Matters, we provide practical tools, honest
          conversations, and transformational resources to help you build relationships
          that last.
        </p>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/50 py-20">
        <div className="container-prose grid gap-6 md:grid-cols-2">
          {[
            {
              tag: "Our Vision",
              body: "To raise a generation of people who build healthier relationships, make wiser decisions, and create families that flourish for generations.",
            },
            {
              tag: "Our Mission",
              body: "To equip individuals, couples, and communities with practical wisdom, transformational teaching, and proven relationship frameworks that inspire lasting growth in love, marriage, and life.",
            },
          ].map((c) => (
            <div key={c.tag} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="eyebrow">{c.tag}</div>
              <p className="mt-4 font-serif text-2xl leading-snug text-foreground">{c.body}</p>
            </div>
          ))}
        </div>
        <div className="container-prose mt-6">
          <div className="rounded-3xl border border-gold/40 bg-gold/10 p-8 text-center">
            <div className="eyebrow text-primary">Our Brand Promise</div>
            <p className="mt-3 font-serif text-2xl italic text-foreground">
              Every healthy relationship begins with one wise decision.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-prose py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">How We Help</div>
          <h2 className="mt-3 font-serif text-4xl text-foreground">How We Help You Grow</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-border bg-card p-7 transition hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-2xl">{s.icon}</div>
              <h3 className="mt-5 font-serif text-xl text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap teaser — the signature IP */}
      <section className="bg-primary py-24 text-primary-foreground">
        <div className="container-prose">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The Relationship Roadmap™
            </div>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              One Framework. Six Essential Stages. A Lifetime Of Better Decisions.
            </h2>
            <p className="mt-5 text-primary-foreground/80">
              Healthy relationships are built through intentional growth. The Relationship
              Roadmap™ is a practical journey through the key stages of relationship
              development, from preparing yourself for love to building a marriage that
              stands the test of time.
            </p>
            <p className="mt-3 font-serif text-lg italic text-gold">
              You're not buying six books. You're beginning one transformational journey.
            </p>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((r) => (
              <li
                key={r.stage}
                className="group relative rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-6 transition hover:bg-primary-foreground/[0.08]"
              >
                <div className="flex items-center gap-3 text-gold">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60 font-serif text-sm">
                    {String(r.stage).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Stage {r.stage}, {r.name}
                  </span>
                </div>
                <div className="mt-4 font-serif text-lg leading-snug">{r.book}</div>
                <p className="mt-2 text-sm text-primary-foreground/70">{r.promise}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link
              to="/roadmap"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90"
            >
              Begin Your Relationship Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="container-prose py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">Who We Serve</div>
          <h2 className="mt-3 font-serif text-4xl text-foreground">
            There Is A Wise Next Step For Every Relationship Season
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_SEGMENTS.map((a) => (
            <div key={a.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-xl text-foreground">{a.title}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-cream py-24">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow">Why Choose Us</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">
              Why People Choose Life &amp; Relationship Matters
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {WHY_US.map((w, i) => (
              <div key={w.title} className="rounded-2xl border border-border bg-background p-6">
                <div className="font-serif text-3xl text-primary">{String(i + 1).padStart(2, "0")}</div>
                <div className="mt-3 font-serif text-lg text-foreground">{w.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="container-prose py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/10 blur-2xl" />
            <img
              src={founderImg}
              alt="Praise Iworima, Founder of Life & Relationship Matters"
              width={900}
              height={1100}
              loading="lazy"
              className="aspect-[4/5] w-full max-w-md rounded-3xl object-cover shadow-elegant"
            />
          </div>
          <div>
            <div className="eyebrow">Meet The Founder</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">Meet Praise Iworima</h2>
            <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">
              Relationship Educator · Author · Speaker
            </p>
            <p className="mt-6 text-muted-foreground">
              For over 20 years, Praise Iworima has experienced the realities of building a
              marriage, leading people, and helping others navigate important life
              decisions. With a background in engineering leadership and a Master's degree
              in Engineering Management from Northumbria University, she brings a unique
              approach to relationships, combining structure, wisdom, practical tools, and
              compassionate conversations.
            </p>
            <p className="mt-4 text-muted-foreground">
              She is the founder of Life &amp; Relationship Matters and creator of The
              Relationship Roadmap™, a framework designed to help individuals and couples
              build healthier relationships through intentional growth and wiser decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Read Praise's Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
              >
                Invite Praise To Speak
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking */}
      <section className="bg-secondary/50 py-24">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow flex items-center justify-center gap-2">
              <Mic className="h-4 w-4" /> Speaking &amp; Workshops
            </div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">
              Bring Life &amp; Relationship Matters To Your Audience
            </h2>
            <p className="mt-4 text-muted-foreground">
              Praise delivers practical and inspiring talks that help people understand
              themselves, communicate better, and build stronger relationships.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="font-serif text-xl text-foreground">Speaking Topics Include</h3>
              <ul className="mt-5 space-y-3">
                {SPEAKING_TOPICS.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="font-serif text-xl text-foreground">Suitable For</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {SPEAKING_VENUES.map((v) => (
                  <li key={v} className="flex items-center gap-3 text-sm text-foreground/80">
                    <span className="text-gold">✓</span>
                    {v}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Book A Speaking Engagement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog / Podcast teaser */}
      <section className="container-prose py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/10 blur-2xl" />
            <img
              src={leadCoachImg}
              alt="Praise Iworima, Lead Coach at Life & Relationship Matters Academy"
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-elegant"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="eyebrow">Learn, Grow &amp; Stay Inspired</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">
              New writing and conversations, every week.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From the studio of the Life &amp; Relationship Matters Academy, honest teaching
              and coaching to help you build love that truly lasts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/blog" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
                Read the Blog
              </Link>
              <Link to="/blog" className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent">
                Listen to the Podcast
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Personal note from Praise */}
      <section className="bg-cream py-20">
        <div className="container-prose">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-border bg-background p-10 shadow-soft md:p-14">
            <p className="font-serif text-2xl italic leading-snug text-primary md:text-3xl">
              One wise decision today can transform your relationships tomorrow.
            </p>
            <p className="mt-6 text-muted-foreground">
              Hello, I'm Praise Iworima, founder of Life &amp; Relationship Matters.
            </p>
            <p className="mt-4 text-muted-foreground">
              I believe healthier relationships are built through wisdom, understanding,
              and intentional choices. That is why I created The Relationship Roadmap™
              Collection, a practical collection of eBooks to help you:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: "❤️", text: "Make wiser relationship choices" },
                { icon: "💍", text: "Prepare for a stronger marriage" },
                { icon: "💬", text: "Improve communication and connection" },
                { icon: "💔", text: "Heal from heartbreak and move forward" },
              ].map((i) => (
                <li key={i.text} className="flex items-start gap-3 text-sm text-foreground/80">
                  <span aria-hidden="true">{i.icon}</span>
                  {i.text}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">
              Whether you are single, dating, engaged, married, or rebuilding after a
              difficult season, there is a resource designed for your journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={COLLECTION_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Explore The Relationship Roadmap™ Collection
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/books"
                className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
              >
                See The Six Stages
              </Link>
            </div>
            <p className="mt-8 border-t border-border pt-6 font-serif text-lg italic text-foreground/80">
              Because better relationships don't happen by chance; they are built
              intentionally.
            </p>
          </div>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="container-prose py-16">
        <div className="rounded-[2rem] bg-primary p-10 text-primary-foreground md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Join Our Community
              </div>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                Start Your Relationship Growth Journey Today
              </h2>
              <p className="mt-3 text-primary-foreground/75">
                Get practical relationship tools delivered directly to your inbox:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-primary-foreground/85">
                {[
                  "Free Relationship Checklist",
                  "Dating Wisdom Guide",
                  "Communication Tips",
                  "Early access to new books and courses",
                ].map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-gold">✓</span> {i}
                  </li>
                ))}
              </ul>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90"
              >
                Send Me The Free Resources
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-prose pb-24">
        <div className="rounded-[2rem] border border-border bg-cream p-10 text-center md:p-16">
          <div className="eyebrow">Ready To Begin?</div>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
            Your Next Wise Decision Could Change Your Relationship Story.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Whether you are preparing, rebuilding, healing, or growing, there is a next
            step waiting for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/books" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Explore The Books
            </Link>
            <Link to="/services" className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent">
              Book Coaching
            </Link>
            <Link to="/contact" className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent">
              Invite Praise To Speak
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
