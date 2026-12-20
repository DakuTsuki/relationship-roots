import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  HeartHandshake,
  MessageCircleHeart,
  Video,
} from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import academyLogo from "../assets/larem-academy-logo-v2.png.asset.json";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "LAREM Academy | Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Explore practical relationship learning from Life & Relationship Matters, with a clear starting point in The Relationship Roadmap™.",
      },
      { property: "og:title", content: "LAREM Academy | Life & Relationship Matters" },
      {
        property: "og:description",
        content:
          "Practical, values-led learning for healthier relationships and wiser decisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Academy,
});

const pathways = [
  {
    icon: Compass,
    title: "Prepare with wisdom",
    audience: "For singles and people dating",
    description:
      "Build self-awareness, recognise healthy foundations, and make relationship choices with greater clarity.",
    stages: "Prepare · Discern · Decide",
  },
  {
    icon: MessageCircleHeart,
    title: "Grow stronger together",
    audience: "For engaged and married couples",
    description:
      "Develop better conversations, strengthen friendship, and build the everyday habits that help love last.",
    stages: "Communicate · Build",
  },
  {
    icon: HeartHandshake,
    title: "Heal and begin again",
    audience: "For anyone rebuilding after heartbreak",
    description:
      "Make space for healing, rediscover your sense of self, and move toward future relationships with hope.",
    stages: "Heal · Prepare",
  },
];

const learningWays = [
  {
    icon: Compass,
    title: "Follow a clear framework",
    description:
      "The Relationship Roadmap™ offers six connected stages, so you can focus on the next wise step for your season.",
    link: "/roadmap" as const,
    linkText: "Explore the Roadmap",
  },
  {
    icon: BookOpen,
    title: "Learn through practical reading",
    description:
      "Use the six-book collection as a self-guided resource for reflection, honest conversations, and real-life decisions.",
    link: "/books" as const,
    linkText: "Browse the books",
  },
  {
    icon: Video,
    title: "Watch and keep learning",
    description:
      "Visit the resource library for video teaching and ideas you can return to as your relationship journey grows.",
    link: "/resources" as const,
    linkText: "Visit free resources",
  },
];

function Academy() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <div className="container-prose grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="eyebrow">LAREM Academy · Life &amp; Relationship Matters</div>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              Learn the wisdom to build relationships that last.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              A growing learning home for practical, values-led relationship education.
              Find guidance for your season, learn at your own pace, and take one wise
              step at a time.
            </p>
            <img
              src={academyLogo.url}
              alt="LAREM Academy, Life & Relationship Matters, Cohort One"
              width={1192}
              height={1280}
              fetchPriority="high"
              className="mt-7 aspect-[1192/1280] w-full max-w-[190px] rounded-2xl border border-border object-contain shadow-soft"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Start with the Roadmap <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
              >
                Ask about learning opportunities
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-background p-8 shadow-soft md:p-10">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Begin here
            </div>
            <h2 className="mt-2 font-serif text-2xl leading-snug text-foreground">
              One framework. Six essential stages.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The Relationship Roadmap™ is the Academy's practical foundation, guiding
              you from preparation and discernment to healing and building lasting love.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Prepare", "Discern", "Decide", "Communicate", "Heal", "Build"].map(
                (stage) => (
                  <span
                    key={stage}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground/80"
                  >
                    {stage}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container-prose py-20 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow">Learning for your season</div>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            Choose a wise next step for where you are.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every relationship journey is different. These pathways bring together the
            themes and resources most relevant to each season.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pathways.map((pathway) => {
            const Icon = pathway.icon;
            return (
              <article
                key={pathway.title}
                className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary">
                  {pathway.audience}
                </div>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{pathway.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {pathway.description}
                </p>
                <div className="mt-6 border-t border-border pt-4 text-xs font-medium text-foreground/70">
                  {pathway.stages}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-secondary/50 py-20 md:py-24">
        <div className="container-prose">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <div className="eyebrow">Learn, reflect, grow</div>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Practical learning, made for real life.
              </h2>
              <p className="mt-4 text-muted-foreground">
                The Academy brings together trusted teaching and useful tools, so insight
                can become a wiser choice, a better conversation, and a healthier pattern.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Clear ideas you can put into practice",
                  "Guidance for different relationship seasons",
                  "A compassionate, values-led approach",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4">
              {learningWays.map((way) => {
                const Icon = way.icon;
                return (
                  <article
                    key={way.title}
                    className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-[auto_1fr] sm:items-start"
                  >
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-foreground">{way.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {way.description}
                      </p>
                      <Link
                        to={way.link}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                      >
                        {way.linkText} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="container-prose py-20 md:py-24">
        <div className="rounded-[2rem] bg-primary px-7 py-12 text-center text-primary-foreground md:px-14 md:py-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Keep growing
          </div>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight md:text-4xl">
            Your next wise decision can start here.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/75">
            Explore the learning resources already available, or contact us to ask about
            upcoming Academy courses and workshops.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90"
            >
              Explore the books <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10"
            >
              Contact the Academy
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}