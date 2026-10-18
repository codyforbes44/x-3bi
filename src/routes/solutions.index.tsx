import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { solutions, type Solution } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/solutions/")({
  component: SolutionsPage,
  head: () =>
    seo(
      "/solutions",
      "AI Solutions — BookMe, Voice, Office & More | Ʒʙɪ",
      "Ready-to-use AI tools from 3BI: BookMe, Browser, Office, OS, PlanIt, and Voice. Local setup help in Durant, OK.",
    ),
});

const quiz: { q: string; options: { label: string; tag: Solution["tags"][number] }[] }[] = [
  {
    q: "What's eating most of your time?",
    options: [
      { label: "Phone calls", tag: "phones" },
      { label: "Scheduling", tag: "customers" },
      { label: "Paperwork & email", tag: "office" },
      { label: "Keeping projects on track", tag: "planning" },
    ],
  },
  {
    q: "What would help the most?",
    options: [
      { label: "More customers", tag: "customers" },
      { label: "Less busywork", tag: "save-time" },
      { label: "Everything in one place", tag: "tech" },
      { label: "A clear plan", tag: "planning" },
    ],
  },
  {
    q: "How techy is your team?",
    options: [
      { label: "Not at all", tag: "save-time" },
      { label: "Somewhat", tag: "office" },
      { label: "Pretty techy", tag: "tech" },
    ],
  },
];

function SolutionsPage() {
  const [answers, setAnswers] = useState<Solution["tags"][number][]>([]);
  const step = answers.length;
  const done = step >= quiz.length;
  const picks = done
    ? [...solutions]
        .map((s) => ({ s, score: s.tags.filter((t) => answers.includes(t)).length }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)
        .map((x) => x.s)
    : [];

  return (
    <>
      <PageHero eyebrow="Solutions" title="Ready-made AI tools you can start using this week.">
        Each one is built to be simple. Try it yourself, or let us set it up and show your team the ropes.
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <article key={s.slug} className="panel flex flex-col p-6">
              <s.icon className="size-6 text-primary" />
              <h2 className="mt-4 text-xl font-semibold">{s.name}</h2>
              <p className="text-sm font-medium text-primary/90">{s.tagline}</p>
              <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
              <p className="mt-3 text-xs text-muted-foreground"><span className="text-foreground">Great for:</span> {s.forWho}</p>
              <div className="mt-auto flex gap-2 pt-6">
                <Button asChild size="sm">
                  <a href={s.url} target="_blank" rel="noopener noreferrer">Visit <ExternalLink className="size-3.5" /></a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/solutions/$slug" params={{ slug: s.slug }}>Details</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-6">
        <div className="panel p-6 md:p-8" aria-live="polite">
          <p className="eyebrow flex items-center gap-2"><Sparkles className="size-3.5" /> Quick quiz</p>
          <h2 className="mt-2 text-2xl font-bold">Which solution fits me?</h2>
          {!done ? (
            <>
              <p className="mt-1 font-mono text-xs text-muted-foreground">Question {step + 1} of {quiz.length}</p>
              <p className="mt-4 text-lg">{quiz[step]?.q}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {quiz[step]?.options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => setAnswers([...answers, o.tag])}
                    className="min-h-12 rounded-md border border-border px-4 text-left text-sm transition-colors hover:border-primary hover:bg-accent"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-muted-foreground">Based on your answers, start here:</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {picks.map((s) => (
                  <Link key={s.slug} to="/solutions/$slug" params={{ slug: s.slug }} className="rounded-md border border-primary/50 p-4 hover:bg-accent">
                    <s.icon className="size-5 text-primary" />
                    <p className="mt-2 font-semibold">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.tagline}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/get-started">Help me set it up <ArrowRight className="size-4" /></Link>
                </Button>
                <Button variant="ghost" onClick={() => setAnswers([])}>Start over</Button>
              </div>
            </>
          )}
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
