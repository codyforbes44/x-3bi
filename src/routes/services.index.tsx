import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, FaqBlock, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () =>
    seo(
      "/services",
      "Services — Websites, Apps, Automation & AI Training | Ʒʙɪ",
      "AI setup & training, websites, custom apps, automation, security checkups, and social marketing from 3BI in Durant, OK.",
    ),
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Hands-on help, from first AI steps to full custom builds.">
        Every job starts with a free chat and a written plan. You always know what you're getting and what it costs.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="panel flex flex-col p-6 md:p-7">
              <div className="flex items-start justify-between gap-4">
                <s.icon className="size-6 text-primary" />
                <span className="font-mono text-xs text-muted-foreground">From {s.startingAt} · {s.timeline}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
              <ul className="mt-4 space-y-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Button asChild variant="outline" size="sm">
                  <Link to="/services/$slug" params={{ slug: s.slug }}>Learn more <ArrowRight className="size-4" /></Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FaqBlock />
      <ClosingCta />
    </>
  );
}
