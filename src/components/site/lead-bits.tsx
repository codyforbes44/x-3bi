import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitLead } from "@/lib/lead";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

/** Hidden field bots fill in; humans never see it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export const heroTitle = "mt-4 max-w-3xl text-3xl leading-tight font-bold md:text-5xl";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        {title}
        {children ? <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{children}</div> : null}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Not sure where to start? That's what we're here for.", body = "Grab a free 30-minute chat. No pressure, no jargon — just honest advice from your local AI team." }: { title?: string; body?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="panel glow-ring flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">{body}</p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button asChild size="lg"><Link to="/get-started">Get started <ArrowRight className="size-4" /></Link></Button>
          <Button asChild size="lg" variant="outline"><a href={PHONE_TEL}><Phone className="size-4" /> {PHONE_DISPLAY}</a></Button>
        </div>
      </div>
    </section>
  );
}

export function TipsSignup() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setError(null);
    const r = await submitLead({ kind: "newsletter", email: String(f.get("email") ?? ""), website: String(f.get("website") ?? ""), startedAt });
    if (r.ok) setState("done");
    else { setError(r.error ?? null); setState("idle"); }
  }

  if (state === "done") return <p className="text-sm text-primary">You're in! Watch your inbox for practical AI tips.</p>;
  return (
    <form onSubmit={onSubmit} className="relative">
      <Honeypot />
      <label htmlFor="tips-email" className="text-sm text-muted-foreground">Free AI tips for your business, now and then:</label>
      <div className="mt-2 flex gap-2">
        <Input id="tips-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" className="h-11" />
        <Button type="submit" disabled={state === "sending"} className="h-11">{state === "sending" ? "…" : "Sign up"}</Button>
      </div>
      {error ? <p role="alert" className="mt-2 text-xs text-destructive">{error}</p> : null}
    </form>
  );
}
