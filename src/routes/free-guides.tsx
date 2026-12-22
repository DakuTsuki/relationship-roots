import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { CONTACT_EMAIL } from "../lib/site-data";

export const Route = createFileRoute("/free-guides")({
  head: () => ({
    meta: [
      { title: "Before You Say “I Do” | Free Marriage Guides | Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Three free guides to help you prepare your heart, your relationship and your future, wherever you are in the journey.",
      },
      { property: "og:title", content: "Before You Say “I Do” | Free Marriage Guides" },
      {
        property: "og:description",
        content: "Three free guides for singles, dating and engaged couples.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FreeGuides,
});

/**
 * Optional: set VITE_GUIDES_FORM_URL (in Vercel > Settings > Environment Variables)
 * to your email provider's form/endpoint (Mailchimp, MailerLite, Brevo, Formspree...).
 * The page POSTs { email, source } as JSON and shows success only if the endpoint accepts it.
 * If it is not set, the form falls back to opening an email to CONTACT_EMAIL.
 */
const FORM_URL = (import.meta as unknown as { env: Record<string, string | undefined> }).env
  .VITE_GUIDES_FORM_URL;

const guides = [
  {
    kind: "Self assessment",
    title: "The Marriage Readiness Checklist",
    description:
      "A nine-part self-assessment built around the 7 Foundations. Score your readiness in areas including emotional maturity, finances and commitment. Compare your answers to see what you still need to discuss before setting a wedding date.",
    bestFor: "Engaged couples and those seriously considering marriage.",
    tone: "wine",
  },
  {
    kind: "Conversation guide",
    title: "7 Questions Every Couple Must Ask Before Marriage",
    description:
      "Seven questions with follow-up prompts help you explore how each of you handles conflict, money, family expectations and change. Start with one question and give each other time to answer honestly.",
    bestFor: "Couples who are dating seriously or newly engaged and want to go beyond small talk.",
    tone: "cream",
  },
  {
    kind: "Guided journal",
    title: "Reflection Guide for Singles",
    description:
      "A personal welcome letter opens this six-part journal. Explore healing, identity, faith, relationship patterns, readiness and what you want in a partner. Each section offers space for reflection, and the guide closes with a prayer.",
    bestFor: "Singles who want to prepare their heart and mind before entering a new relationship.",
    tone: "rose",
  },
] as const;

const toneClasses: Record<(typeof guides)[number]["tone"], string> = {
  wine: "bg-primary text-[#ffe9c6]",
  cream: "bg-[#fff9ec] text-primary",
  rose: "bg-[#b86e59] text-white",
};

function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 54" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <circle cx="22" cy="32" r="17" />
        <circle cx="42" cy="32" r="17" />
        <path d="M22 15 14 7 18 2H26L30 7Z M14 7H30M22 15 19 7 22 2 25 7Z" />
      </g>
    </svg>
  );
}

function GuideCover({ kind, title, tone, index }: { kind: string; title: string; tone: (typeof guides)[number]["tone"]; index: number }) {
  const rotate = index % 2 === 0 ? "-rotate-[7deg]" : "rotate-6";
  return (
    <div
      aria-hidden="true"
      className="grid place-items-center rounded-2xl bg-gradient-to-br from-[#f0dfcd] via-[#fff8ef] to-[#e6cdb5] py-12"
    >
      <div
        className={`${rotate} ${toneClasses[tone]} flex h-[270px] w-[190px] flex-col items-center justify-between p-6 text-center font-serif text-[22px] leading-[1.1] shadow-[2px_3px_#eee0d0,4px_6px_#a48468,10px_18px_19px_rgba(86,43,25,0.27)] outline outline-1 -outline-offset-[12px] outline-[#cda564]`}
      >
        <small className="font-sans text-[10px] uppercase tracking-wider">{kind}</small>
        <span>{title}</span>
        <Rings className="h-[52px] w-[65px] text-[#cea059]" />
        <small className="font-sans text-[10px] uppercase tracking-wider">
          Life &amp; Relationship
          <br />
          Matters
        </small>
      </div>
    </div>
  );
}

type Status = "idle" | "sending" | "success" | "error" | "mailto";

function FreeGuides() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!email) return;

    if (!FORM_URL) {
      const subject = "Please send me the free guides";
      const body = `Please send the three free guides to: ${email}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: "free-guides" }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-cream">
        <img
          src="/images/couple.webp"
          alt="A couple sharing a moment over an open journal"
          className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[59%] object-cover [mask-image:linear-gradient(90deg,transparent,#000_31%)] lg:block"
        />
        <div className="container-prose py-16 md:py-24">
          <div className="max-w-xl">
            <div className="eyebrow">Free marriage guides</div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-primary sm:text-5xl lg:text-6xl">
              Before You Say “I Do,”{" "}
              <em className="italic text-[#926827]">or Before You Even Meet Them</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/80">
              Three free guides to help you prepare your heart, your relationship and your
              future, wherever you are in the journey.
            </p>
            <a
              href="#get"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              <Mail className="h-5 w-5" />
              Send Me the Free Guides
            </a>
          </div>
        </div>
        <img
          src="/images/couple.webp"
          alt=""
          aria-hidden="true"
          className="block h-64 w-full object-cover [mask-image:linear-gradient(transparent,black_20%)] sm:h-80 lg:hidden"
        />
      </section>

      {/* Intro */}
      <section id="guides" className="container-prose py-16 text-center md:py-20">
        <div className="text-3xl text-gold">♡</div>
        <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl leading-tight text-primary md:text-4xl">
          Most people prepare for the wedding day.{" "}
          <em className="italic text-[#926827]">Few prepare for the marriage itself.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          When you disagree, who usually makes the first move towards peace? When you talk about
          money, what do you find hardest to say? If you’re single, which pattern from a past
          relationship would you like to change?
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Whether you’re single, dating or engaged, these three guides give you questions to sit
          with, write about and come back to as your circumstances change.
        </p>
      </section>

      {/* Guides */}
      <section className="container-prose space-y-14 pb-16 md:pb-24">
        {guides.map((g, i) => (
          <article
            key={g.title}
            className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[36%_1fr] md:gap-12"
          >
            <GuideCover kind={g.kind} title={g.title} tone={g.tone} index={i} />
            <div>
              <div className="eyebrow">{g.kind}</div>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-primary">{g.title}</h3>
              <p className="mt-4 text-muted-foreground">{g.description}</p>
              <p className="mt-4 text-sm text-foreground/80">
                <strong className="text-primary">Best for</strong> {g.bestFor}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Email capture */}
      <section id="get" className="bg-primary py-16 text-center text-primary-foreground md:py-20">
        <div className="container-prose">
          <h2 className="font-serif text-3xl text-[#ffedcd] md:text-4xl">Get All Three, Free</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Enter your email and we’ll send the full set straight to your inbox.
          </p>
          <form onSubmit={onSubmit} className="mx-auto mt-8 max-w-xl text-left">
            <label htmlFor="guides-email" className="text-sm">
              Email Address
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="guides-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="min-w-0 flex-1 rounded-xl border-0 bg-white px-4 py-4 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-xl bg-[#efcb90] px-6 py-4 text-sm font-semibold text-[#471024] hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Yes, Send Them to Me"}
              </button>
            </div>
            <p className="mt-3 text-xs text-primary-foreground/70">No spam. Unsubscribe anytime.</p>
            <p role="status" aria-live="polite" className="mt-3 text-sm">
              {status === "success" && "Thank you! Check your inbox for the guides."}
              {status === "mailto" &&
                "Your email app should open with a request for the guides. Just press send."}
              {status === "error" &&
                "Sorry, something went wrong. Please try again, or email us directly."}
            </p>
          </form>
        </div>
      </section>

      {/* Coaching */}
      <section className="container-prose py-16 text-center md:py-20">
        <div className="text-3xl text-gold">♡</div>
        <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">This Is Just the Beginning</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Perhaps one question brought up a conversation you’ve been avoiding. Or you recognised a
          pattern you’re ready to break. Coaching gives you space to talk it through and decide
          what to do next.
        </p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Learn About Coaching <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </SiteLayout>
  );
}
