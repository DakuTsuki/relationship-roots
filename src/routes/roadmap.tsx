import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { ROADMAP } from "../lib/site-data";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "The Relationship Roadmap™ — Six Essential Stages" },
      {
        name: "description",
        content:
          "The Relationship Roadmap™: a six-stage journey from preparation to a marriage that lasts — with a book for every stage.",
      },
      { property: "og:title", content: "The Relationship Roadmap™" },
      { property: "og:description", content: "One journey. Six essential stages. A wiser next step for every season." },
    ],
  }),
  component: Roadmap,
});

function Roadmap() {
  return (
    <SiteLayout>
      <section className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container-prose text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">The Relationship Roadmap™</div>
          <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
            One Journey. Six Essential Stages.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/75">
            A framework — and a set of companion books — for every wise step from single life to a marriage that truly lasts.
          </p>
        </div>
      </section>
      <section className="container-prose py-20">
        <ol className="relative space-y-8 border-l border-border pl-8 md:space-y-12 md:pl-12">
          {ROADMAP.map((r) => (
            <li key={r.stage} className="relative">
              <span className="absolute -left-[43px] md:-left-[55px] grid h-10 w-10 place-items-center rounded-full bg-primary font-serif text-sm text-primary-foreground shadow-soft">
                {r.stage}
              </span>
              <div className="rounded-2xl border border-border bg-card p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Stage {r.stage} · {r.name}
                </div>
                <h2 className="mt-3 font-serif text-2xl text-foreground md:text-3xl">{r.book}</h2>
                <Link
                  to="/books"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  View this book <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </SiteLayout>
  );
}
