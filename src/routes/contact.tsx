import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteLayout } from "../components/site/SiteLayout";
import { CONTACT_EMAIL } from "../lib/site-data";

function sendViaEmail(e: React.FormEvent<HTMLFormElement>, subjectPrefix: string) {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  const entries = Array.from(data.entries()).filter(([, v]) => String(v).trim() !== "");
  const subjectField = String(data.get("subject") ?? "").trim();
  const subject = subjectField ? `${subjectPrefix}: ${subjectField}` : subjectPrefix;
  const body = entries.map(([k, v]) => `${k}: ${v}`).join("\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact, Life & Relationship Matters" },
      {
        name: "description",
        content:
          "Get in touch with Life & Relationship Matters. Book speaking engagements, coaching, or send us a message.",
      },
      { property: "og:title", content: "Contact, Life & Relationship Matters" },
      { property: "og:description", content: "Book Praise for a talk, request coaching, or start a conversation." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="bg-cream py-20 md:py-24">
        <div className="container-prose text-center">
          <div className="eyebrow">Contact</div>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Let's start a conversation.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Send us a message, request coaching, or book a speaking engagement. We usually reply within 48 hours.
          </p>
        </div>
      </section>

      <section className="container-prose py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-primary"><Mail className="h-5 w-5" /><span className="font-serif text-lg">Email</span></div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block break-all text-sm text-muted-foreground hover:text-primary">{CONTACT_EMAIL}</a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-primary"><Phone className="h-5 w-5" /><span className="font-serif text-lg">Phone</span></div>
              <a href="tel:+447962692419" className="mt-2 block text-sm text-muted-foreground hover:text-primary">+44 07962 692419</a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-primary"><MapPin className="h-5 w-5" /><span className="font-serif text-lg">Based in</span></div>
              <p className="mt-2 text-sm text-muted-foreground">Durham, United Kingdom, serving audiences worldwide.</p>
            </div>
          </div>

          <div className="space-y-10">
            <form onSubmit={(e) => sendViaEmail(e, "Website enquiry")} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h2 className="font-serif text-2xl text-foreground">Send a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your message opens in your email app, addressed to {CONTACT_EMAIL}.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" />
                <Field label="Email" name="email" type="email" />
                <div className="sm:col-span-2">
                  <Field label="Subject" name="subject" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
                  <textarea id="message" name="message" rows={5} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <button className="mt-6 w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 sm:w-auto">
                Send Message
              </button>
            </form>

            <form onSubmit={(e) => sendViaEmail(e, "Speaking enquiry")} className="rounded-3xl border border-border bg-card p-8">
              <div className="eyebrow">Speaking &amp; Workshops</div>
              <h2 className="mt-2 font-serif text-2xl text-foreground">Book Praise to speak.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                For keynotes, workshops, church events, and organizational trainings.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Organization" name="organization" />
                <Field label="Event date" name="event date" type="date" />
                <Field label="Contact person" name="contact person" />
                <Field label="Email" name="contact email" type="email" />
                <div className="sm:col-span-2">
                  <label htmlFor="details" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Event details</label>
                  <textarea id="details" name="event details" rows={4} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <button className="mt-6 w-full rounded-full bg-gold px-6 py-3 text-sm font-medium text-gold-foreground hover:opacity-90 sm:w-auto">
                Submit Booking Inquiry
              </button>
            </form>
          </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
