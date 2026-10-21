import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { assessments, formatDate } from "@/lib/assessments";
import { priceOf } from "@/lib/services";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/security-assessments/")({
  component: AssessmentsPage,
  head: () =>
    seo({
      title: "Security Assessments & Vulnerabilities | 3BI, Durant, OK",
      description: "Plain-English write-ups from 3BI on hidden security risks in everyday hardware and software, and what you can do about them.",
      path: "/security-assessments",
    }),
});

function AssessmentsPage() {
  const { price, unit } = priceOf("security");
  return (
    <>
      <PageHero eyebrow="Security" title={<h1 className={heroTitle}>Security assessments &amp; vulnerabilities.</h1>}>
        Our write-ups on security risks hiding in the gear and software you use every day — what they are, why they matter, and what you can do.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {assessments.map((a) => (
            <article key={a.slug} className="panel flex flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-destructive/50 px-2.5 py-0.5 text-xs text-destructive"><ShieldAlert className="size-3.5" />{a.severity}</span>
                <span className="font-mono text-xs text-muted-foreground">{formatDate(a.date)}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold">{a.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{a.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild><Link to="/security-assessments/$slug" params={{ slug: a.slug }}>Read the summary</Link></Button>
                <Button asChild variant="outline"><a href={a.pdf} target="_blank" rel="noopener"><Download className="size-4" /> Download PDF</a></Button>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Want us to check your own setup? <Link to="/services/$slug" params={{ slug: "security" }} className="text-primary underline-offset-4 hover:underline">Security Checkups</Link> are {price.toLowerCase()} {unit}.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
