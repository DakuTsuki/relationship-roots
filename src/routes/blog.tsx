import { createFileRoute } from "@tanstack/react-router";
import { Headphones, Mic } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import blogPrepare from "../assets/blog/prepare.jpg";
import blogDiscern from "../assets/blog/discern.jpg";
import blogDecide from "../assets/blog/decide.jpg";
import blogCommunicate from "../assets/blog/communicate.jpg";
import blogHeal from "../assets/blog/heal.jpg";
import blogBuild from "../assets/blog/build.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & Podcast, Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Weekly essays and podcast episodes on love, marriage, healing, and personal growth from Engr. Praise Iworima.",
      },
      { property: "og:title", content: "Blog & Podcast, Life & Relationship Matters" },
      { property: "og:description", content: "Learn, grow, and stay inspired, new writing and conversations every week." },
    ],
  }),
  component: Blog,
});

const POSTS = [
  { title: "The Question Every Single Should Answer Before Dating", cat: "Prepare", date: "Aug 12, 2026", excerpt: "Before you look for the right person, become the right person. Here's where to start.", image: blogPrepare },
  { title: "5 Red Flags That Look Like Love", cat: "Discern", date: "Aug 5, 2026", excerpt: "Some warning signs wear a very convincing costume. Learn to see through them.", image: blogDiscern },
  { title: "How to Have the Money Conversation Before You Marry", cat: "Decide", date: "Jul 28, 2026", excerpt: "A step-by-step script for the talk most couples avoid, and shouldn't.", image: blogDecide },
  { title: "The Truth About Difficult Conversations in Marriage", cat: "Communicate", date: "Jul 20, 2026", excerpt: "What's really happening when a small disagreement becomes a big fight.", image: blogCommunicate },
  { title: "From Heartbreak to Wholeness: A 90-Day Path", cat: "Heal", date: "Jul 12, 2026", excerpt: "Grief has a shape. Here is a gentle framework for moving through it.", image: blogHeal },
  { title: "The 7 Foundations Every Healthy Marriage Needs", cat: "Build", date: "Jul 4, 2026", excerpt: "Skip one of these and everything else becomes twice as hard.", image: blogBuild },
];


function Blog() {
  return (
    <SiteLayout>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-prose text-center">
          <div className="eyebrow">Blog &amp; Podcast</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Learn, grow &amp; stay inspired.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Weekly essays and conversations on the topics that shape love, marriage, healing, and personal growth.
          </p>
        </div>
      </section>

      <section className="container-prose py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.title} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-soft">
              <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]">
                  <span className="text-primary">{p.cat}</span>
                  <span className="text-muted-foreground">{p.date}</span>
                </div>
                <h2 className="mt-3 font-serif text-xl leading-snug text-foreground">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                <a href="#" className="mt-4 text-sm font-medium text-primary hover:underline">Read more →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-prose grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">The Podcast</div>
            <h2 className="mt-3 font-serif text-4xl">Praiselife Line, the conversations continue.</h2>
            <p className="mt-4 text-primary-foreground/75">
              Honest, wise, and warm conversations for singles, couples, and everyone in between.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-gold-foreground"><Headphones className="h-4 w-4" /> Apple Podcasts</a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-5 py-2.5 text-sm font-medium"><Mic className="h-4 w-4" /> Spotify</a>
            </div>
          </div>
          <div className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/[0.05] p-6">
            <div className="aspect-video w-full rounded-xl bg-primary-foreground/10 grid place-items-center text-primary-foreground/60 text-sm">
              Podcast player embed
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
