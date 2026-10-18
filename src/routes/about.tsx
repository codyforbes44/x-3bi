import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Ʒʙɪ — Sovereign Systems Engineering" },
      {
        name: "description",
        content:
          "3BI is an engineering company founded by Cody Forbes, building sovereign systems: software clients own, operate, and can audit end to end.",
      },
      { property: "og:title", content: "About | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content:
          "Mission, engineering principles, and what 3BI builds.",
      },
      { property: "og:url", content: "https://3bi.io/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/about" }],
  }),
});

const principles = [
  ["Ownership over dependency", "Systems are deployed into accounts the client controls. Leaving should always be possible — and never necessary."],
  ["Small surface, deep build", "Fewer moving parts, each one understood. Complexity is a cost, not a credential."],
  ["Security as a default state", "Least privilege, managed secrets, encryption in transit and at rest, and audit trails from day one."],
  ["Written before built", "Scope, architecture, and acceptance criteria are documented before code exists."],
  ["Measurable outcomes", "Every engagement names what it should change and how that change is observed."],
  ["Honest scope", "If a project shouldn't be built, or is cheaper bought, we say so before invoicing."],
];

function AboutPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            An engineering company for people who intend to own their systems.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Ʒʙɪ was founded by Cody Forbes to build the kind of software that usually
            only exists inside well-funded internal teams — and to hand it over intact.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Mission</p>
            <h2 className="mt-3 text-3xl font-bold">Sovereign systems</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Most businesses now run on software they rent, can&apos;t inspect, and
                can&apos;t leave. That&apos;s a strategic risk dressed up as convenience.
              </p>
              <p>
                We build the opposite: applications, voice agents, and automated
                workflows that run in infrastructure the client owns, with the keys,
                source, and data in their hands. Cognitive automation should expand what
                a team can do — not quietly take custody of how it operates.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow">What we build</p>
            <h2 className="mt-3 text-3xl font-bold">The work</h2>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              {[
                "Neural voice agents on carrier-grade telephony",
                "Custom applications, portals, and internal tools",
                "Agentic and rules-based workflow automation",
                "High-performance marketing sites and content platforms",
                "Security inspections and remediation planning",
                "Content and social programs for technical brands",
              ].map((w) => (
                <li key={w} className="border-l border-primary/60 pl-4 text-sm">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Principles</p>
          <h2 className="mt-3 text-3xl font-bold">How we engineer</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {principles.map(([t, b], i) => (
              <div key={t}>
                <span className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="panel flex flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-muted-foreground">
            Bring a problem, a constraint, or a half-built system. We&apos;ll tell you
            what it takes.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">Book a consult</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
