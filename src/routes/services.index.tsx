import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/services";
import { seo } from "@/lib/seo";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () =>
    seo({
      title: "Services — AI Training, Websites, Apps & Automation | 3BI",
      description: "Hands-on AI help from 3BI in Durant, OK: AI setup & training, websites, custom apps, automation, security checkups, and social marketing.",
      path: "/services",
    }),
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title={<h1 className={heroTitle}>3BI services: hands-on help, from first steps to full builds.</h1>}>
        Whether you just want to learn the basics or need something built from scratch, we'll meet you where you are.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="panel group flex flex-col p-6 transition-colors hover:border-primary/60 md:p-7">
              <s.icon className="size-5 text-primary" />
              <h2 className="mt-3 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
              <ul className="mt-4 space-y-1.5">
                {s.deliverables.slice(0, 3).map((d) => (
                  <li key={d} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{d}</li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-primary">Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
