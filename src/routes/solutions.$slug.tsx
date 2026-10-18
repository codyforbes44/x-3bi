import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { solutions } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const solution = solutions.find((s) => s.slug === params.slug);
    if (!solution) throw notFound();
    return { slug: solution.slug };
  },
  head: ({ params, loaderData }) => {
    const s = solutions.find((x) => x.slug === loaderData?.slug);
    if (!s) return { meta: [{ title: "Solution not found | Ʒʙɪ" }, { name: "robots", content: "noindex" }] };
    return seo(`/solutions/${params.slug}`, `${s.name} — ${s.tagline} | Ʒʙɪ`, s.description, "product");
  },
  component: SolutionPage,
});

function SolutionPage() {
  const { slug } = Route.useLoaderData();
  const s = solutions.find((x) => x.slug === slug)!;
  const others = solutions.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`Solutions · ${s.name}`} title={s.tagline}>
        <p>{s.description}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={s.url} target="_blank" rel="noopener noreferrer">Try {s.name} <ExternalLink className="size-4" /></a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/get-started">Talk to us about setup</Link>
          </Button>
        </div>
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2">
        <div className="panel p-7">
          <h2 className="text-xl font-semibold">What you get</h2>
          <ul className="mt-4 space-y-3">
            {s.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 text-primary" />{f}</li>
            ))}
          </ul>
        </div>
        <div className="panel p-7">
          <h2 className="text-xl font-semibold">Who it's for</h2>
          <p className="mt-4 text-sm text-muted-foreground">{s.forWho}</p>
          <h2 className="mt-6 text-xl font-semibold">Need a hand?</h2>
          <p className="mt-2 text-sm text-muted-foreground">We'll set it up, connect it to what you already use, and train your team. Most setups take a few days.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <h2 className="text-lg font-semibold">Other solutions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} to="/solutions/$slug" params={{ slug: o.slug }} className="panel flex items-center justify-between p-4 hover:border-primary/60">
              <span className="flex items-center gap-3"><o.icon className="size-4 text-primary" />{o.name}</span>
              <ArrowRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
