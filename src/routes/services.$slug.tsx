import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { SolutionImage } from "@/components/site/solution-image";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const s = services.find((x) => x.slug === loaderData?.slug);
    if (!s) return { meta: [{ title: "Service not found | 3BI" }, { name: "robots", content: "noindex" }] };
    return seo({ title: `${s.title} in Durant, OK | 3BI`, description: s.summary, path: `/services/${s.slug}` });
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = services.find((x) => x.slug === slug)!;
  const related = solutions.filter((x) => s.related.includes(x.slug));
  const others = services.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero eyebrow={`Services · ${s.title}`} title={<h1 className={heroTitle}>{s.title}: {s.short}</h1>}>
        {s.summary}
        <p className="mt-5 font-mono text-sm text-primary">{s.price} <span className="text-muted-foreground">{s.unit}</span></p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/get-started">Get started <ArrowRight className="size-4" /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/pricing">See pricing</Link></Button>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-3">
        <div className="panel p-6">
          <h2 className="eyebrow">What you get</h2>
          <ul className="mt-4 space-y-2.5">
            {s.deliverables.map((d) => <li key={d} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>)}
          </ul>
        </div>
        <div className="panel p-6">
          <h2 className="eyebrow">Who it's for</h2>
          <ul className="mt-4 space-y-2.5">
            {s.forWho.map((d) => <li key={d} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>)}
          </ul>
        </div>
        <div className="panel p-6">
          <h2 className="eyebrow">How it works</h2>
          <ol className="mt-4 space-y-2.5">
            {s.steps.map((d, i) => <li key={d} className="flex gap-3 text-sm"><span className="font-mono text-xs text-primary">0{i + 1}</span>{d}</li>)}
          </ol>
        </div>
      </section>

      {related.length ? (
        <section className="mx-auto max-w-6xl px-5 pb-6">
          <h2 className="text-2xl font-bold">Tools that pair well</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <a key={r.slug} href={r.url} target="_blank" rel="noopener" className="panel flex flex-col gap-3 p-3 hover:border-primary/60">
                <SolutionImage s={r} />
                <span className="px-2 pb-2"><span className="flex items-center gap-1 font-medium">{r.name} <ArrowUpRight className="size-3" /></span><span className="text-sm text-muted-foreground">{r.tagline}</span></span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <CtaBand />

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="eyebrow">Other services</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => (
            <Link key={o.slug} to="/services/$slug" params={{ slug: o.slug }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm hover:border-primary/60">
              <o.icon className="size-4 text-primary" /> {o.title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
