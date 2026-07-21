import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileText, PlayCircle } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import videoUrl from "../assets/videos/relationship-matters-video.mp4";
import video2Asset from "../assets/videos/relationship-matters-2.mp4.asset.json";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Free Resources, Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Free downloadable guides: Marriage Readiness Checklist, 7 Questions Every Couple Must Ask Before Marriage, and more.",
      },
      { property: "og:title", content: "Free Resources, Life & Relationship Matters" },
      { property: "og:description", content: "Start your marriage preparation journey with free, practical guides." },
    ],
  }),
  component: Resources,
});

const RESOURCES = [
  { title: "Marriage Readiness Checklist", desc: "The essential self-assessment every couple should complete before saying 'I do.'" },
  { title: "7 Questions Every Couple Must Ask Before Marriage", desc: "The conversations that reveal whether you're truly ready, together." },
  { title: "Reflection Guide for Singles", desc: "Prompts to help you prepare your heart and mind for the right relationship." },
  { title: "Healing Journal Prompts", desc: "Gentle prompts for anyone moving from heartbreak toward wholeness." },
];

function Resources() {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <SiteLayout>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-prose text-center">
          <div className="eyebrow">Free Resources</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Start Your Marriage Preparation Journey
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Practical guides, checklists, and reflection tools, free when you join our community.
          </p>
        </div>
      </section>

      <section className="container-prose py-16">
        <div className="mb-14 rounded-3xl border border-border bg-card p-6 shadow-soft lg:p-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow flex items-center justify-center gap-2"><PlayCircle className="h-4 w-4" /> Video Library</div>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground">
              Short teachings for wiser relationship decisions.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Watch practical relationship and personal-growth videos from Praise Iworima, then explore the free guides below.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-black">
              <video src={videoUrl} controls playsInline preload="metadata" className="h-auto max-h-[70vh] w-full bg-black object-contain" />
            </div>
            <div className="overflow-hidden rounded-2xl bg-black">
              <video src={video2Asset.url} controls playsInline preload="metadata" className="h-auto max-h-[70vh] w-full bg-black object-contain" />
            </div>
          </div>
        </div>


        {!unlocked && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setUnlocked(true);
            }}
            className="mx-auto mb-14 max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-soft"
          >
            <h2 className="font-serif text-2xl text-foreground">Unlock your free guides</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your email and get instant access to every downloadable resource below.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-full border border-input bg-background px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
                Unlock Downloads
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {RESOURCES.map((r) => (
            <div key={r.title} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-lg text-foreground">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                <button
                  disabled={!unlocked}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Download className="h-4 w-4" />
                  {unlocked ? "Download PDF" : "Locked"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
