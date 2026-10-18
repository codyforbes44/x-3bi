import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Link2, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { solutions, solutionBySlug } from "@/lib/solutions";
import { services } from "@/lib/services";
import { seo } from "@/lib/seo";
import { SolutionImage } from "@/components/site/solution-image";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () =>
    seo({
      title: "AI Solutions from 3BI in Durant, OK — BookMe, SixVox, Voice & more",
      description: "Seven AI tools from 3BI in Durant, OK — including Browser, which builds a website from one sentence. BookMe, Office, OS, PlanIt, SixVox, Voice too.",
      path: "/solutions",
      image: { path: "/og-home.jpg", alt: "3BI — Your local AI team in Durant, OK" },
    }),
});

function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title={<h1 className={heroTitle}>3BI solutions: seven AI tools, one local team behind them.</h1>}>
        Every 3BI tool works on its own and works even better together. Try any of them, and if you'd like a hand, our Durant team will set it up with you.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((s) => {
            const pair = solutionBySlug(s.pairsWith);
            const svc = services.find((x) => x.slug === s.service);
            return (
              <article key={s.slug} id={s.slug} className="panel flex flex-col p-6 md:p-7">
                <a href={s.url} target="_blank" rel="noopener" aria-label={`Open ${s.name}`} className="-mx-1 mb-5 block transition-opacity hover:opacity-90"><SolutionImage s={s} /></a>
                <div className="flex items-start gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface"><s.icon className="size-5 text-primary" /></span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-semibold">{s.name}</h2>
                      {s.starter ? <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary"><Sparkles className="size-3" /> Start here</span> : null}
                      {s.highlight ? <span className="inline-flex items-center gap-1 rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"><Wand2 className="size-3" /> {s.highlight}</span> : null}
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">{s.url.replace("https://", "")}</p>
                  </div>
                </div>
                {s.priceNote ? <p className="mt-3 inline-block rounded-md bg-surface px-2 py-1 font-mono text-xs text-primary">{s.priceNote}</p> : null}
                <p className="mt-4 font-medium leading-relaxed">{s.tagline}</p>
                <ul className="mt-3 space-y-1.5">
                  {s.bullets.map((b) => <li key={b} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{b}</li>)}
                </ul>
                {s.highlight ? (
                  <div className="mt-4 rounded-lg border border-primary/30 bg-primary/5 p-3">
                    <p className="font-mono text-xs text-primary">CREATE MODE</p>
                    <p className="mt-1 text-sm text-muted-foreground">Flip to Create → describe the site in one sentence → watch it build in about 30 seconds.</p>
                  </div>
                ) : null}
                <p className="mt-4 text-sm text-muted-foreground"><span className="text-foreground">Great for:</span> {s.forWho}</p>
                {pair ? <p className="mt-2 flex gap-2 text-sm text-muted-foreground"><Link2 className="mt-0.5 size-4 shrink-0 text-primary" /><span><span className="text-foreground">Works with {pair.name}:</span> {s.pairNote}</span></p> : null}
                {svc ? <p className="mt-2 text-sm text-muted-foreground">Want it done for you? See <Link to="/services/$slug" params={{ slug: svc.slug }} className="text-primary underline-offset-4 hover:underline">{svc.title}</Link>.</p> : null}
                <div className="mt-5 flex-1" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button asChild size="lg"><a href={s.url} target="_blank" rel="noopener">Try {s.name} <ArrowUpRight className="size-4" /></a></Button>
                  <Button asChild size="lg" variant="outline"><Link to="/get-started" search={{ solution: s.slug }}>Get help setting it up</Link></Button>
                </div>
              </article>
            );
          })}
        </div>
        <div className="panel mt-8 flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-semibold">Which one is right for me?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Answer 3 quick questions and we'll point you to a good first pick.</p>
          </div>
          <Button asChild size="lg" variant="outline"><Link to="/" hash="helper">Take the 30-second quiz</Link></Button>
        </div>
      </section>
      <CtaBand title="Want help picking or setting one up?" body="Tell us what you're trying to do and we'll recommend the right fit — free." />
    </>
  );
}
