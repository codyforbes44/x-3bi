import { CredentialBadge } from "@/components/site/credential-badge";
import { BrandMark } from "@/components/site/brand-mark";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { solutions } from "@/lib/solutions";
import { services } from "@/lib/services";
import { CITY, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { TipsSignup } from "./lead-bits";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-display text-base font-semibold">Ʒʙɪ</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Your local AI team in {CITY}. We help businesses figure out AI, set it up, and actually use it.
          </p>
          <div className="mt-5 space-y-1 text-sm">
            <a href={PHONE_TEL} className="flex min-h-9 items-center gap-2 text-muted-foreground hover:text-primary"><Phone className="size-4" /> {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="flex min-h-9 items-center gap-2 text-muted-foreground hover:text-primary"><Mail className="size-4" /> {EMAIL}</a>
            <p className="flex min-h-9 items-center gap-2 text-muted-foreground"><MapPin className="size-4" /> {CITY} · serving Texoma &amp; remote</p>
          </div>
          <div className="mt-4"><CredentialBadge text="Google Certified Developer" /></div>
          <div className="mt-6 max-w-sm"><TipsSignup /></div>
        </div>

        <div>
          <h3 className="eyebrow">Solutions</h3>
          <ul className="mt-4 space-y-1 text-sm">
            {solutions.map((s) => (
              <li key={s.slug}><a href={s.url} target="_blank" rel="noopener" className="flex min-h-9 items-center text-muted-foreground hover:text-primary">{s.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Services</h3>
          <ul className="mt-4 space-y-1 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="flex min-h-9 items-center text-muted-foreground hover:text-primary">{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Company</h3>
          <ul className="mt-4 space-y-1 text-sm">
            {([
              { to: "/projects", label: "Projects" },
              { to: "/resources", label: "Resources" },
              { to: "/pricing", label: "Pricing" },
              { to: "/about", label: "About" },
              { to: "/security-assessments", label: "Security assessments" },
              { to: "/contact", label: "Contact" },
              { to: "/get-started", label: "Get started" },
              { to: "/privacy", label: "Privacy" },
              { to: "/terms", label: "Terms" },
              { to: "/affiliate-disclosure", label: "Affiliate disclosure" },
              { to: "/twilio-consent", label: "Messaging consent" },
            ] as const).map((l) => (
              <li key={l.to}><Link to={l.to} className="flex min-h-9 items-center text-muted-foreground hover:text-primary">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Ʒʙɪ · 3BI · {CITY}</span>
          <span>Local AI resources, made simple</span>
        </div>
      </div>
    </footer>
  );
}
