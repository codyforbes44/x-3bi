import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { solutions } from "@/lib/solutions";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/lead-bits";

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () =>
    seo({
      title: "AI Solutions — BookMe, Voice, Office & more | 3BI",
      description: "Ready-to-use AI tools from 3BI in Durant, OK: BookMe, Browser, Office, OS, PlanIt, and Voice. Try one, and we'll help you set it up.",
      path: "/solutions",
    }),
});

function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="AI tools you can start using this week.">
        Each one is built by 3BI and lives on its own site. Try it out — and if you want help getting it running, we'll set it up with you.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((s) => (
            <article key={s.slug} id={s.slug} className="panel flex flex-col p-6 md:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-surface"><s.icon className="size-5 text-primary" /></span>
                <div>
                  <h2 className="text-xl font-semibold">{s.name}</h2>
                  <p className="font-mono text-xs text-muted-foreground">{s.url.replace("https://", "")}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed">{s.tagline}</p>
              <p className="mt-2 text-sm text-muted-foreground"><span className="text-foreground">Great for:</span> {s.forWho}</p>
              <div className="mt-5 flex-1" />
              <Button asChild className="w-full sm:w-auto"><a href={s.url} target="_blank" rel="noopener">Try {s.name} <ArrowUpRight className="size-4" /></a></Button>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Want help picking or setting one up?" body="Tell us what you're trying to do and we'll recommend the right fit — free." />
    </>
  );
}
