import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock, Radar, Zap, Server } from "lucide-react";
import { services } from "@/lib/site-content";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ʒʙɪ | Modern Engineering & Cognitive Automation" },
      {
        name: "description",
        content:
          "3BI engineers Voice AI, custom applications, websites, agentic automation, and security inspections — sovereign systems you own.",
      },
      {
        property: "og:title",
        content: "Ʒʙɪ | Modern Engineering & Cognitive Automation",
      },
      {
        property: "og:description",
        content:
          "Sovereign systems, built to spec. Voice AI, custom apps, automation, and security engineering.",
      },
      { property: "og:url", content: "https://3bi.io/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/" }],
  }),
});

const trust = [
  {
    icon: Server,
    title: "Sovereign systems",
    body: "You own the accounts, the code, the data, and the keys. No lock-in, no rented black boxes.",
  },
  {
    icon: Lock,
    title: "Encryption posture",
    body: "TLS in transit, encryption at rest, secrets in managed vaults, least-privilege access by default.",
  },
  {
    icon: Zap,
    title: "Delivery speed",
    body: "Scoped in days, first working increment in weeks. Fixed checkpoints instead of open-ended retainers.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--primary) 26%, transparent), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
          <p className="eyebrow">Engineering · Automation · Security</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-bold md:text-6xl">
            <span className="text-gradient">Modern engineering</span> and cognitive
            automation for operators who want to own their stack.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Ʒʙɪ designs and ships production systems — neural voice agents, custom
            applications, automated workflows, and hardened infrastructure — with the
            engineering discipline usually reserved for internal teams.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/contact">
                Book a consult <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/services">Explore services</Link>
            </Button>
          </div>
          <p className="mt-6 font-mono text-xs text-muted-foreground">
            support@3bi.io · 1-888-884-1091
          </p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3">
          {trust.map((t) => (
            <div key={t.title} className="bg-[#010c14] p-7">
              <t.icon className="size-5 text-primary" />
              <h2 className="mt-4 text-base font-semibold">{t.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service bento */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">Capabilities</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Six disciplines, one team</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Engagements are scoped independently and can be combined into a single
          delivery program.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-6">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to={s.to}
              className={`panel group p-6 transition-colors hover:border-primary/60 ${
                i < 2 ? "md:col-span-3" : i === 5 ? "md:col-span-6" : "md:col-span-2"
              }`}
            >
              <s.icon className="size-5 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                {s.cta}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Method</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">How an engagement runs</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {[
              ["01", "Consult", "A working session on the problem, constraints, and what success measures."],
              ["02", "Blueprint", "Architecture, scope, milestones, and a fixed cost or rate band before work starts."],
              ["03", "Build", "Increments you can inspect. Weekly checkpoints, no silent sprints."],
              ["04", "Handover", "Credentials, documentation, and an operating runbook transferred to you."],
            ].map(([n, title, body]) => (
              <div key={n}>
                <span className="font-mono text-xs text-primary">{n}</span>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="panel glow-ring flex flex-col items-start gap-6 p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Radar className="size-5 text-primary" />
            <h2 className="mt-4 text-2xl font-bold md:text-3xl">
              Bring us the system you can&apos;t staff for.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Thirty minutes is usually enough to tell you whether it&apos;s a build, a
              buy, or a bad idea.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">
              Book a consult <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
