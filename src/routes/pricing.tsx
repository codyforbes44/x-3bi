import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, solutions } from "@/lib/site-content";
import { ClosingCta, FaqBlock, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () =>
    seo("/pricing", "Pricing — Simple, Upfront Prices | Ʒʙɪ", "Clear starting prices for 3BI AI setup, websites, custom apps, automation, security checkups, and social marketing. Free first consult."),
});

function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Straightforward prices. No surprises.">
        Your first 30-minute chat is free. After that you get a written quote before any work starts.
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold">Services</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.slug} className={`panel flex flex-col p-6 ${i === 0 ? "glow-ring" : ""}`}>
              {i === 0 ? <span className="eyebrow">Best place to start</span> : null}
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 font-display text-3xl font-bold">
                <span className="text-sm font-normal text-muted-foreground">from </span>{s.startingAt}
              </p>
              <p className="font-mono text-xs text-muted-foreground">{s.timeline}</p>
              <ul className="mt-4 space-y-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>
                ))}
              </ul>
              <Button asChild className="mt-auto" variant={i === 0 ? "default" : "outline"}>
                <Link to="/get-started" className="mt-6">Get a quote</Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <h2 className="text-2xl font-bold">Solutions</h2>
        <p className="mt-2 text-sm text-muted-foreground">Plans and pricing live on each product's site. We can set any of them up for you.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <a key={s.slug} href={s.url} target="_blank" rel="noopener noreferrer" className="panel flex items-center justify-between p-4 hover:border-primary/60">
              <span className="flex items-center gap-3"><s.icon className="size-4 text-primary" /><span><span className="block font-medium">{s.name}</span><span className="text-xs text-muted-foreground">See plans</span></span></span>
              <ExternalLink className="size-4 text-muted-foreground" />
            </a>
          ))}
        </div>
      </section>

      <FaqBlock />
      <ClosingCta />
    </>
  );
}
