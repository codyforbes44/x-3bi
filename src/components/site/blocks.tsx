import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs, site } from "@/lib/site-content";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
        {children ? <div className="mt-5 max-w-2xl text-muted-foreground">{children}</div> : null}
      </div>
    </section>
  );
}

export function FaqBlock({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <p className="eyebrow">Questions</p>
      <h2 className="mt-3 text-2xl font-bold md:text-3xl">Good questions, straight answers</h2>
      <Accordion type="single" collapsible className="mt-6">
        {items.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="min-h-12 text-left text-base">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function ClosingCta({ title = "New to AI? Let's talk — first 30 minutes are on us." }: { title?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="panel glow-ring flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            No pressure, no jargon. Just a friendly chat about what could save you time.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link to="/get-started">Get started <ArrowRight className="size-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={site.phoneHref}><Phone className="size-4" /> {site.phone}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function seo(path: string, title: string, description: string, type = "website") {
  const url = `${site.url}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
