import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Mail, Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";
import { SOCIAL_LINKS } from "@/lib/site-data";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9.01a8.16 8.16 0 0 0 4.77 1.52V7.09a4.85 4.85 0 0 1-1.84-.4Z"/>
    </svg>
  );
}

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/roadmap", label: "Roadmap" },
  { to: "/books", label: "Books" },
  { to: "/blog", label: "Blog" },
  { to: "/resources", label: "Free Resources" },
  { to: "/contact", label: "Contact" },
  { to: "/free-guides", label: "Free Guides" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="container-prose flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 min-w-0" onClick={() => setOpen(false)}>
            <img
              src={logo}
              alt="Life & Relationship Matters logo"
              width={36}
              height={36}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span className="truncate font-serif text-lg font-semibold text-foreground">
              Life &amp; Relationship Matters
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm text-foreground/75 hover:text-primary transition-colors"
                activeProps={{ className: "text-primary font-medium" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
            >
              Book Speaking
            </Link>
          </div>
          <button
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-border/60 bg-background">
            <div className="container-prose flex flex-col py-3">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm text-foreground/80"
                  activeProps={{ className: "text-primary font-medium" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
              >
                Book Speaking
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-24 border-t border-border/60 bg-primary text-primary-foreground">
        <div className="container-prose grid gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="font-serif text-2xl">Life &amp; Relationship Matters</div>
            <p className="mt-3 max-w-md text-sm text-primary-foreground/75">
              Timeless wisdom for healthier relationships, wiser decisions, and a more
              fulfilling life. Founded by Engr. Praise Iworima.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20"><Instagram className="h-4 w-4" /></a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20"><Facebook className="h-4 w-4" /></a>
              <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20"><Youtube className="h-4 w-4" /></a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20"><TikTokIcon className="h-4 w-4" /></a>
              <a href="mailto:info@lifeandrelationshipmatters.com" aria-label="Email" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20"><Mail className="h-4 w-4" /></a>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-gold">Explore</div>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li><Link to="/" className="hover:text-gold">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold">About</Link></li>
              <li><Link to="/services" className="hover:text-gold">Services</Link></li>
              <li><Link to="/academy" className="hover:text-gold">Academy</Link></li>
              <li><Link to="/roadmap" className="hover:text-gold">The Roadmap™</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-widest text-gold">Connect</div>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li><Link to="/academy" className="hover:text-gold">LAREM Academy</Link></li>
              <li><Link to="/books" className="hover:text-gold">Books &amp; Shop</Link></li>
              <li><Link to="/blog" className="hover:text-gold">Blog &amp; Podcast</Link></li>
              <li><Link to="/resources" className="hover:text-gold">Free Resources</Link></li>
              <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="container-prose flex flex-col gap-2 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Life &amp; Relationship Matters. All rights reserved.</div>
            <div>info@lifeandrelationshipmatters.com · +44 07962 692419 · Durham, UK</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
