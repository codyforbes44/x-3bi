import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => seo("/projects", "Projects — Sites & Apps We've Built | Ʒʙɪ", "See real websites and apps 3BI has built for customers. Click through to the live projects."),
});

function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Projects" title="Stuff we've built. Go poke around.">
        Real projects, live on the web. More on the way.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.url} className="panel overflow-hidden">
              <div className="grid-bg flex aspect-video items-center justify-center border-b border-border bg-surface/40">
                <span className="font-display text-2xl font-bold text-gradient">{new URL(p.url).hostname}</span>
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-muted-foreground">{p.client}</p>
                <h2 className="mt-1 text-xl font-semibold">{p.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.services.map((s) => (
                    <span key={s} className="rounded-full border border-border px-2.5 py-0.5 text-xs">{s}</span>
                  ))}
                </div>
                <Button asChild className="mt-5" size="sm">
                  <a href={p.url} target="_blank" rel="noopener noreferrer">Visit live site <ExternalLink className="size-3.5" /></a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ClosingCta title="Want to be our next project?" />
    </>
  );
}
