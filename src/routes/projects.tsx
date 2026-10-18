import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () =>
    seo({
      title: "Projects — Customer Builds by 3BI | Durant, OK",
      description: "See websites and apps 3BI has built for customers, starting with woodyford.me.",
      path: "/projects",
    }),
});

function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Projects" title={<h1 className={heroTitle}>3BI projects: things we've built for real people.</h1>}>
        A growing list of customer builds. Click through and take a look around.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.url} className="panel flex flex-col overflow-hidden">
              <div className="grid aspect-[16/10] place-items-center border-b border-border bg-surface grid-bg">
                <span className="font-display text-4xl font-bold text-primary">{p.initials}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-semibold">{p.name}</h2>
                <p className="font-mono text-xs text-muted-foreground">{p.url.replace("https://", "")}</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => <span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>)}
                </div>
                <div className="mt-5 flex-1" />
                <Button asChild variant="outline"><a href={p.url} target="_blank" rel="noopener">Visit site <ArrowUpRight className="size-4" /></a></Button>
              </div>
            </article>
          ))}
          <div className="panel grid place-items-center border-dashed p-8 text-center">
            <div>
              <p className="text-lg font-semibold">Your project here?</p>
              <p className="mt-2 text-sm text-muted-foreground">We'd love to build something with you.</p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Got an idea? Let's talk about it." />
    </>
  );
}
