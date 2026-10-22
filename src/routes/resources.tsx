import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Info, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resources, resourceSections, type Resource, type ResourceSection, goPath } from "@/lib/resources";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () =>
    seo({
      title: "Suggested Resources — Cool Tech We're Watching | 3BI",
      description: "Gadgets and gear the 3BI team in Durant, OK actually likes — flying cameras, robot vacuums, modular PCs and more, with honest notes on each.",
      path: "/resources",
    }),
});

/**
 * Six columns, so each section's count divides evenly:
 * featured = 3 + 3 (two wide cards, then three), explore = 3 + 3 + 3
 * (six cards, then the last card beside the "tell us" panel).
 */
const span: Record<ResourceSection, (i: number) => string> = {
  featured: (i) => (i < 2 ? "lg:col-span-3" : "lg:col-span-2"),
  explore: (i) => (i < 6 ? "lg:col-span-2" : "lg:col-span-3"),
};

function ResourceCard({ r, wide }: { r: Resource; wide: boolean }) {
  return (
    <article className="panel flex flex-col p-6">
      <a href={goPath(r)} target="_blank" rel="sponsored noopener" tabIndex={-1} aria-hidden="true" className="mb-5 block">
        <div className="aspect-[1200/630] overflow-hidden rounded-lg border border-border/70 bg-surface">
          {r.image ? (
            <picture>
              {r.imageWebp ? <source srcSet={r.imageWebp} type="image/webp" /> : null}
              <img src={r.image} alt={r.imageAlt ?? r.name} width={1200} height={630} loading="lazy" decoding="async" className="size-full object-contain p-4 transition-transform duration-500 hover:scale-[1.03] sm:p-6" />
            </picture>
          ) : (
            <div className="grid size-full place-items-center grid-bg">
              <span className="font-display text-4xl font-bold text-primary">{r.name.charAt(0)}</span>
            </div>
          )}
        </div>
      </a>
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface font-display text-lg font-bold text-primary">
          {r.name.charAt(0)}
        </span>
        <div className="flex-1">
          <h3 className={wide ? "text-xl leading-snug font-semibold" : "text-lg leading-snug font-semibold"}>{r.name}</h3>
          <p className="font-mono text-xs text-muted-foreground">{r.maker}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{r.blurb}</p>
      <div className="mt-5">
        <Button asChild size="lg" variant="outline">
          <a href={goPath(r)} target="_blank" rel="sponsored noopener">
            Visit {r.maker} <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </div>
    </article>
  );
}

function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title={<h1 className={heroTitle}>Cool tech we're watching.</h1>}>
        Every now and then a gadget shows up that makes us stop and say "okay, that's neat." This is our running list — the
        futuristic stuff we like, keep an eye on, and recommend to people who ask. No jargon, no spec sheets: just what a thing
        is and why it caught our attention.
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pt-10">
        <div className="panel flex items-start gap-3 border-primary/30 bg-primary/5 p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Some links may be affiliate links; we may earn a commission at no cost to you. It never changes what we put on this
            page — we only list things we'd genuinely point a friend at. As an Amazon Associate, 3BI earns from qualifying
            purchases.{" "}
            <Link to="/affiliate-disclosure" className="text-primary underline underline-offset-4">Read our affiliate disclosure</Link>.
          </p>
        </div>
      </section>

      {resourceSections.map((section) => {
        const items = resources.filter((r) => r.section === section.key);
        if (!items.length) return null;
        return (
          <section key={section.key} id={section.key} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{section.label}</p>
                <h2 className="mt-3 max-w-2xl text-2xl font-bold md:text-3xl">
                  {section.key === "featured" ? "The ones we keep talking about." : "Still interesting, still on the list."}
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{section.note}</p>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {items.map((r, i) => (
                <div key={r.url} className={span[section.key](i)}>
                  <ResourceCard r={r} wide={i < 2 && section.key === "featured"} />
                </div>
              ))}
              {section.key === "explore" ? (
                <div className="lg:col-span-3">
                  <div className="panel flex h-full flex-col items-start justify-center gap-3 border-dashed p-6">
                    <h3 className="text-lg font-semibold">Got a product you think we should check out?</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      We're just getting started with partner links. If you make or sell something we'd genuinely recommend,
                      tell us — we'd rather hear it from you than miss it.
                    </p>
                    <Button asChild size="lg" variant="outline">
                      <Link to="/contact">Talk to us <Sparkles className="size-4" /></Link>
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      <CtaBand title="Want help figuring out which of these is worth it?" body="Tell us what you're trying to do and we'll tell you honestly whether a gadget solves it — or whether you don't need it." />
    </>
  );
}
