import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assessmentBySlug, formatDate } from "@/lib/assessments";
import { seo } from "@/lib/seo";
import { PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/security-assessments/$slug")({
  loader: ({ params }) => {
    const a = assessmentBySlug(params.slug);
    if (!a) throw notFound();
    return { slug: a.slug };
  },
  head: ({ params }) => {
    const a = assessmentBySlug(params.slug);
    if (!a) return { meta: [{ title: "Assessment not found | 3BI" }, { name: "robots", content: "noindex" }] };
    return seo({ title: `${a.title} Security Assessment | 3BI`, description: a.summary, path: `/security-assessments/${a.slug}` });
  },
  component: AssessmentPage,
});

function AssessmentPage() {
  const { slug } = Route.useLoaderData();
  const a = assessmentBySlug(slug)!;
  return (
    <>
      <PageHero eyebrow="Security assessment" title={<h1 className={heroTitle}>{a.title}</h1>}>
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-destructive/50 px-2.5 py-0.5 text-xs text-destructive"><ShieldAlert className="size-3.5" />{a.severity}</span>
          <span className="font-mono text-xs">{formatDate(a.date)}</span>
        </span>
      </PageHero>
      <article className="mx-auto max-w-3xl px-5 py-14">
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline"><a href={a.pdf} target="_blank" rel="noopener"><Download className="size-4" /> Download PDF</a></Button>
          <Button asChild variant="ghost"><Link to="/security-assessments"><ArrowLeft className="size-4" /> All assessments</Link></Button>
        </div>
        {a.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-semibold">{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>)}
            {s.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}
        <p className="mt-10 text-xs text-muted-foreground">Based on publicly documented architecture and disclosed vulnerabilities. Firmware is proprietary and may change.</p>
        <div className="panel mt-10 p-6">
          <h2 className="text-lg font-semibold">Worried about this?</h2>
          <p className="mt-2 text-sm text-muted-foreground">We'll look at your machines and accounts and give you a plain-English fix list.</p>
          <Button asChild className="mt-4"><Link to="/services/$slug" params={{ slug: "security" }}>Get a security checkup</Link></Button>
        </div>
      </article>
    </>
  );
}
