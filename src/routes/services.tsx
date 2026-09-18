import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/site-content";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services — Voice AI, Apps, Automation & Security | Ʒʙɪ" },
      {
        name: "description",
        content:
          "Voice AI, website development, custom applications, agentic automation, security inspections, and social marketing from 3BI.",
      },
      { property: "og:title", content: "Services | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content:
          "Six engineering disciplines: Voice AI, web, custom apps, automation, security, and social.",
      },
      { property: "og:url", content: "https://3bi.io/services" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/services" }],
  }),
});

function ServicesPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            Engineering services, scoped like engineering — not like retainers.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Every engagement starts with a written scope, a milestone plan, and a clear
            definition of what you own at the end.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="panel flex flex-col p-7">
              <s.icon className="size-5 text-primary" />
              <h2 className="mt-4 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-1">
                <Button asChild variant="outline" size="sm">
                  <Link to={s.to}>
                    {s.cta} <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="panel mt-12 flex flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-muted-foreground">
            Not sure which lane fits? Describe the problem and we&apos;ll tell you what
            it actually takes — including when the answer is &ldquo;don&apos;t build
            it.&rdquo;
          </p>
          <div className="flex gap-3">
            <Button asChild>
              <Link to="/contact">Book a consult</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
