import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Tag } from "lucide-react";
import { services } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, PageHero, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = services.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ params, loaderData }) => {
    const s = services.find((x) => x.slug === loaderData?.slug);
    if (!s) return { meta: [{ title: "Service not found | Ʒʙɪ" }, { name: "robots", content: "noindex" }] };
    return seo(`/services/${params.slug}`, `${s.title} in Durant, OK | Ʒʙɪ`, s.summary);
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = services.find((x) => x.slug === slug)!;
  return (
    <>
      <PageHero eyebrow={`Services · ${s.title}`} title={s.summary}>
        <div className="flex flex-wrap gap-4 font-mono text-xs">
          <span className="flex items-center gap-1.5"><Tag className="size-3.5 text-primary" /> From {s.startingAt}</span>
          <span className="flex items-center gap-1.5"><Clock className="size-3.5 text-primary" /> {s.timeline}</span>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/get-started">Get a free quote <ArrowRight className="size-4" /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/pricing">See pricing</Link></Button>
        </div>
      </PageHero>
      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-xl font-semibold">What's included</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {s.deliverables.map((d) => (
            <li key={d} className="panel flex gap-3 p-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>
          ))}
        </ul>
      </section>
      <ClosingCta />
    </>
  );
}
