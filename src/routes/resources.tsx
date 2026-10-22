import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Info, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { resources, resourceSections, type Resource } from "@/lib/resources";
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

function ResourceCard({ r }: { r: Resource }) {
  return (
    <article className="panel flex flex-col p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface font-display text-lg font-bold text-primary">
          {r.name.charAt(0)}
        </span>
        <div className="flex-1">
          <h3 className="text-lg leading-snug font-semibold">{r.name}</h3>
          <p className="font-mono text-xs text-muted-foreground">{r.maker}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{r.blurb}</p>
      <div className="mt-5">
        <Button asChild size="lg" variant="outline">
          <a href={r.url} target="_blank" rel="sponsored noopener">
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
            page — we only list things we'd genuinely point a friend at.
          </p>
        </div>
      </section>

      {resourceSections.map((section) => {
        const items = resources.filter((r) => r.section === section.key);
        if (!items.length) return null;
        return (
          <section key={section.key} id={section.key} className="mx-auto max-w-6xl px-5 py-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{section.label}</p>
                <h2 className="mt-3 max-w-2xl text-2xl font-bold md:text-3xl">
                  {section.key === "featured" ? "The ones we keep talking about." : "Still interesting, still on the list."}
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{section.note}</p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((r) => <ResourceCard key={r.url} r={r} />)}
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="panel flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-semibold">Runs something we should take a look at?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              We're just getting started with partner links. If you make or sell a gadget we'd genuinely recommend, tell us —
              we'd rather hear it from you than miss it.
            </p>
          </div>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">Talk to us <Sparkles className="size-4" /></Link>
          </Button>
        </div>
      </section>

      <CtaBand title="Want help figuring out which of these is worth it?" body="Tell us what you're trying to do and we'll tell you honestly whether a gadget solves it — or whether you don't need it." />
    </>
  );
}
