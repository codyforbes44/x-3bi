import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { services, site, solutions } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-5">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="glow-ring grid size-8 place-items-center rounded-md bg-surface font-display text-sm font-bold text-primary">3</span>
            <span className="font-display text-base font-semibold">Ʒʙɪ</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Your local AI folks in Durant, OK. Tools and help to make AI actually useful for your business.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a href={site.phoneHref} className="flex min-h-9 items-center gap-2 text-muted-foreground hover:text-primary">
              <Phone className="size-4" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-9 items-center gap-2 text-muted-foreground hover:text-primary">
              <Mail className="size-4" /> {site.email}
            </a>
            <p className="flex min-h-9 items-center gap-2 text-muted-foreground">
              <MapPin className="size-4" /> Durant, Oklahoma
            </p>
          </div>
        </div>

        <div>
          <h3 className="eyebrow">Solutions</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link to="/solutions/$slug" params={{ slug: s.slug }} className="text-muted-foreground hover:text-primary">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="text-muted-foreground hover:text-primary">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/projects" as const, label: "Projects" },
              { to: "/pricing" as const, label: "Pricing" },
              { to: "/about" as const, label: "About" },
              { to: "/contact" as const, label: "Contact" },
              { to: "/get-started" as const, label: "Get started" },
              { to: "/privacy" as const, label: "Privacy" },
              { to: "/terms" as const, label: "Terms" },
              { to: "/twilio-consent" as const, label: "Messaging consent" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Ʒʙɪ · 3BI · Durant, OK</span>
          <span>Proudly local. Built in Oklahoma.</span>
        </div>
      </div>
    </footer>
  );
}
