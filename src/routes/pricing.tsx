import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — Transparent Engineering Rates | Ʒʙɪ" },
      {
        name: "description",
        content:
          "3BI pricing: Voice AI per connected minute, managed setup, website packages, hourly custom engineering, security inspections, and social retainers.",
      },
      { property: "og:title", content: "Pricing | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content:
          "Transparent rate bands for Voice AI, web, custom apps, automation, security, and social.",
      },
      { property: "og:url", content: "https://3bi.io/pricing" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/pricing" }],
  }),
});

const tiers = [
  {
    name: "Voice AI — Platform",
    price: "$0.18 – $0.32",
    unit: "per connected minute",
    body: "Usage-based voice agent runtime. The band depends on call volume, voice model, and integration depth. Twilio carrier charges are billed through at cost.",
    points: [
      "Neural voice runtime + telephony orchestration",
      "Transcripts, recordings, and call outcomes",
      "Volume tiers reviewed quarterly",
    ],
  },
  {
    name: "Voice AI — Managed Setup",
    price: "$2,500 – $6,000",
    unit: "one-time build",
    body: "Design and deployment of a production voice agent: flows, persona, routing, and integrations. Optional managed care from $500/month.",
    points: [
      "Number provisioning and routing configuration",
      "Persona, script guardrails, transfer logic",
      "CRM / calendar integration and go-live support",
    ],
    featured: true,
  },
  {
    name: "Websites",
    price: "$4,500 – $18,000",
    unit: "per project",
    body: "Marketing sites and content platforms. The range spans a focused brochure build through a multi-template, CMS-backed platform.",
    points: [
      "Design system and component library",
      "Performance, accessibility, and SEO baseline",
      "Analytics, forms, and deployment pipeline",
    ],
  },
  {
    name: "Custom Apps & Automation",
    price: "$165",
    unit: "per hour",
    body: "Custom application and agentic workflow engineering, billed hourly against an agreed estimate, or fixed-bid once the scope is blueprinted.",
    points: [
      "Estimates before work, checkpoints during",
      "Fixed-bid option on well-defined scopes",
      "Documentation and handover included",
    ],
  },
  {
    name: "Security Inspections",
    price: "From $1,800",
    unit: "per inspection",
    body: "External surface, configuration, secrets posture, and dependency review with a prioritized remediation plan.",
    points: [
      "Written findings with severity ranking",
      "Remediation plan and effort estimate",
      "Optional re-test after fixes",
    ],
  },
  {
    name: "Social Marketing",
    price: "$1,500 – $4,500",
    unit: "per month",
    body: "Retained content strategy and production for technical brands. Scope set by channel count and output volume.",
    points: [
      "Positioning and content pillars",
      "Production calendar and scheduling",
      "Monthly performance review",
    ],
  },
];

function PricingPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Pricing</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            Published ranges. Written scopes. No discovery-call pricing games.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            These are the bands real engagements land in. Your quote is fixed in writing
            after the blueprint step, and third-party costs such as carrier and cloud
            usage are billed through at cost.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`panel flex flex-col p-7 ${t.featured ? "glow-ring border-primary/50" : ""}`}
            >
              <h2 className="text-sm font-semibold tracking-wide text-primary">
                {t.name}
              </h2>
              <p className="mt-4 font-display text-3xl font-bold">{t.price}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{t.unit}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.body}
              </p>
              <ul className="mt-5 space-y-2.5">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Button asChild variant={t.featured ? "default" : "outline"} size="sm">
                  <Link to="/contact">Get a quote</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="panel mt-12 p-8">
          <h2 className="text-xl font-semibold">What affects a quote</h2>
          <div className="mt-5 grid gap-6 text-sm text-muted-foreground md:grid-cols-3">
            <p>
              <span className="text-foreground">Integration surface.</span> Every system
              the work must read from or write into adds scope and testing.
            </p>
            <p>
              <span className="text-foreground">Compliance requirements.</span> Regulated
              data, recording rules, and audit needs change the architecture.
            </p>
            <p>
              <span className="text-foreground">Ownership model.</span> Deploying into
              your accounts and infrastructure is standard and priced as such.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
