import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, HandHeart, KeyRound, MapPin, Phone } from "lucide-react";
import { projects, services, site, solutions } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ClosingCta, FaqBlock, seo } from "@/components/site/blocks";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const h = seo(
      "/",
      "Ʒʙɪ | Local AI Help & Tools in Durant, OK",
      "3BI is your local AI provider in Durant, OK — easy AI tools, websites, apps, and automation for small businesses. Call 580-238-4777.",
    );
    return {
      ...h,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "3BI (Ʒʙɪ)",
            url: site.url,
            telephone: "+1-580-238-4777",
            email: site.email,
            address: { "@type": "PostalAddress", addressLocality: "Durant", addressRegion: "OK", addressCountry: "US" },
            areaServed: site.areaServed,
            description: "Local AI resources provider offering AI products and services.",
          }),
        },
      ],
    };
  },
});

const trust = [
  { icon: MapPin, title: "Right here in Durant", body: "Real local people. Grab coffee with us or hop on a call." },
  { icon: KeyRound, title: "You own your stuff", body: "Your accounts, your data, your code. No lock-in, ever." },
  { icon: HandHeart, title: "Humans who answer", body: "Call or text and talk to a person who knows your setup." },
];

const steps = [
  ["01", "Say hi", "Tell us what's bugging you. A free 30-minute chat."],
  ["02", "Get a plan", "A simple written plan and price. No surprises."],
  ["03", "We set it up", "We build or install it, and you see progress weekly."],
  ["04", "You're rolling", "We train your team and stick around for help."],
];

function Index() {
  const featured = projects[0];
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 26%, transparent), transparent 65%)" }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-28">
          <p className="eyebrow">Durant, OK · Local AI resources</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl">
            <span className="text-gradient">AI that actually helps</span> — set up by your neighbors in Durant.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Not sure where to start with AI? That's what we're here for. Ready-to-go tools, websites, custom apps, and
            automations — explained in plain English.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/get-started">Get started free <ArrowRight className="size-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/solutions">See our solutions</Link>
            </Button>
          </div>
          <a href={site.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary">
            <Phone className="size-4" /> Rather talk? {site.phone}
          </a>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3">
          {trust.map((t) => (
            <div key={t.title} className="bg-background p-6 md:p-7">
              <t.icon className="size-5 text-primary" />
              <h2 className="mt-3 text-base font-semibold">{t.title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Solutions</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Ready-made AI tools</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Pick one, try it, and we'll help you set it up.</p>
          </div>
          <Link to="/solutions" className="font-mono text-xs text-primary">All solutions →</Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <Link key={s.slug} to="/solutions/$slug" params={{ slug: s.slug }} className="panel group flex gap-4 p-5 transition-colors hover:border-primary/60">
              <s.icon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow">Services</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Need something custom? We build it.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="panel group p-6 transition-colors hover:border-primary/60">
                <s.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                  From {s.startingAt} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Four easy steps</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {steps.map(([n, t, b]) => (
            <li key={n} className="border-l-2 border-primary/40 pl-4">
              <span className="font-mono text-xs text-primary">{n}</span>
              <h3 className="mt-1 text-lg font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      {featured ? (
        <section className="mx-auto max-w-6xl px-5 pb-4">
          <div className="panel flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Recent project</p>
              <h2 className="mt-2 text-2xl font-bold">{featured.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{featured.summary}</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button asChild variant="outline">
                <a href={featured.url} target="_blank" rel="noopener noreferrer">Visit site <ExternalLink className="size-4" /></a>
              </Button>
              <Button asChild variant="ghost">
                <Link to="/projects">All projects →</Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      <FaqBlock />
      <ClosingCta />
    </>
  );
}
