import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#010c14]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="glow-ring grid size-8 place-items-center rounded-md bg-surface font-display text-sm font-bold text-primary">
              3
            </span>
            <span className="font-display text-base font-semibold">Ʒʙɪ</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Modern engineering and cognitive automation. Sovereign systems, built to
            spec, owned by you.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a
              href="mailto:support@3bi.io"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4" /> support@3bi.io
            </a>
            <a
              href="tel:+18888841091"
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4" /> 1-888-884-1091
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/services", label: "Services" },
              { to: "/voice-ai", label: "Voice AI" },
              { to: "/pricing", label: "Pricing" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Legal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/privacy", label: "Privacy" },
              { to: "/terms", label: "Terms" },
              { to: "/twilio-consent", label: "Messaging & Voice Consent" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Ʒʙɪ · 3BI</span>
          <span>Engineered in the United States</span>
        </div>
      </div>
    </footer>
  );
}
