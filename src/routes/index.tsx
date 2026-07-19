import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import heroImg from "../assets/hero.jpg";
import founderImg from "../assets/founder.jpg";
import leadCoachAsset from "../assets/lead-coach.jpg.asset.json";
import { SERVICES, ROADMAP, AUDIENCES, WHY_US } from "../lib/site-data";

export const Route = createFileRoute("/")({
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
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Timeless Wisdom.
              <br />
              Healthier Relationships.
              <br />
              <span className="text-primary">Better Living.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Helping you build healthier relationships, make wiser decisions, and live a
              more fulfilling life through practical wisdom, honest conversations, and
              intentional personal growth.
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
                Book a Speaking Engagement
              </Link>
            </div>
            <p className="mt-8 max-w-lg font-serif text-lg italic text-foreground/80">
              “Because every healthy relationship begins with one wise decision.”
            </p>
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

      {/* Welcome */}
      <section className="container-prose py-20 text-center">
        <div className="eyebrow">Welcome</div>
        <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl leading-tight text-foreground sm:text-4xl">
          Healthy relationships don't happen by chance. They are built, with wisdom,
          intention, and honest work.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          Life &amp; Relationship Matters exists to help you learn the skills, mindsets,
          and truths that make love, marriage, and personal growth thrive. Whether you're
          single, dating, engaged, married, or healing, there is a wiser next step, and
          we'll walk it with you.
        </p>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/50 py-20">
        <div className="container-prose grid gap-6 md:grid-cols-2">
          {[
            {
              tag: "Our Vision",
              body: "To raise a generation of individuals and couples equipped with the wisdom to build healthy, lasting, and fulfilling relationships.",
            },
            {
              tag: "Our Mission",
              body: "To educate, coach, and inspire people to make wiser decisions in love, marriage, and life, through practical teaching, honest conversation, and intentional growth.",
            },
          ].map((c) => (
            <div key={c.tag} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="eyebrow">{c.tag}</div>
              <p className="mt-4 font-serif text-2xl leading-snug text-foreground">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container-prose py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">Our Services</div>
          <h2 className="mt-3 font-serif text-4xl text-foreground">Wisdom, delivered every way you learn.</h2>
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

      {/* Roadmap teaser */}
      <section className="bg-primary py-24 text-primary-foreground">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">The Relationship Roadmap™</div>
            <h2 className="mt-3 font-serif text-4xl">One Journey. Six Essential Stages.</h2>
            <p className="mt-4 text-primary-foreground/75">
              A guided path from preparation to a marriage that truly lasts.
            </p>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((r) => (
              <li key={r.stage} className="group relative rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-6 transition hover:bg-primary-foreground/[0.08]">
                <div className="flex items-center gap-3 text-gold">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60 font-serif text-sm">
                    {String(r.stage).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">{r.name}</span>
                </div>
                <div className="mt-4 font-serif text-lg leading-snug">{r.book}</div>
                <Link
                  to="/books"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-gold hover:underline"
                >
                  View the book <ArrowRight className="h-3 w-3" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link
              to="/roadmap"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90"
            >
              Walk the full roadmap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="container-prose py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <div className="eyebrow">Who We Serve</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">Wherever you are, there is a next wise step.</h2>
            <p className="mt-4 text-muted-foreground">
              Our teaching, coaching, and resources are shaped for the seasons and
              communities that need them most.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {AUDIENCES.map((a) => (
              <div key={a} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-foreground">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-cream py-24">
        <div className="container-prose">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow">Why Choose Us</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">A voice you can trust for the biggest decisions of your life.</h2>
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
              alt="Engr. Praise Iworima, Founder"
              width={900}
              height={1100}
              loading="lazy"
              className="aspect-[4/5] w-full max-w-md rounded-3xl object-cover shadow-elegant"
            />
          </div>
          <div>
            <div className="eyebrow">Meet the Founder</div>
            <h2 className="mt-3 font-serif text-4xl text-foreground">Engr. Praise Iworima</h2>
            <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">
              Relationship Educator, Speaker, Author
            </p>
            <p className="mt-6 text-muted-foreground">
              With over 15 years of leadership in Nigeria's power sector and a Master's in
              Engineering Management from Northumbria University (UK), Praise brings the
              same clarity, structure, and integrity to relationships that she brought to
              engineering. Married for over 20 years and former host of “Praiselife Line,”
              she is currently developing the Life &amp; Relationship Matters Academy.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
            >
              Read the full story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog / Podcast teaser */}
      <section className="bg-secondary/50 py-20">
        <div className="container-prose grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/10 blur-2xl" />
            <img
              src={leadCoachAsset.url}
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

      {/* Newsletter */}
      <section className="container-prose py-24">
        <div className="rounded-[2rem] bg-primary p-10 text-primary-foreground md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Join Our Community</div>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl">Wisdom for wiser decisions, in your inbox.</h2>
              <p className="mt-3 text-primary-foreground/75">
                Weekly reflections, tools, and early access to new books and courses.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3 sm:flex-row"
            >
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
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-prose pb-24">
        <div className="rounded-[2rem] border border-border bg-cream p-10 text-center md:p-16">
          <div className="eyebrow">Ready to Begin?</div>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
            Your next wise decision could change the course of your relationships, and your life.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/books" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Shop the Books
            </Link>
            <Link to="/contact" className="rounded-full border border-primary/30 px-6 py-3 text-sm font-medium text-primary hover:bg-accent">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
