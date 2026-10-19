import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { priceOf } from "@/lib/services";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";
import { FaqList, faqJsonLd, type Faq } from "@/components/site/faq";

const faqs: Faq[] = [
  { q: "Is the first chat really free?", a: "Yes. 30 minutes, no strings. You'll walk away with ideas either way." },
  { q: "Will I know the price before you start?", a: "Always. You get a written plan with a fixed price or a clear range before any work begins." },
  { q: "Do you offer payment plans?", a: "For larger projects we split payments into milestones, so you pay as things get done." },
  { q: "What about Voice pricing?", a: "Our AI receptionist has its own site with its own pricing at voice.3bi.io." },
];

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    ...seo({
      title: "Pricing — Simple, Upfront Rates | 3BI Durant, OK",
      description: "Clear pricing for AI setup & training, websites, custom apps, automation, security checkups, and social marketing from 3BI. First chat is free.",
      path: "/pricing",
    }),
    scripts: [faqJsonLd(faqs)],
  }),
});

const tiers: { name: string; price: string; unit: string; body: string; points: string[]; featured?: boolean }[] = [
  { name: "AI Setup & Training", ...priceOf("ai-setup"), body: "Get set up and comfortable with AI. Most folks need 2–6 hours.", points: ["In person around Durant or online", "Tools set up on your accounts", "Cheat sheets to keep"], featured: true },
  { name: "Websites", ...priceOf("websites"), body: "From a sharp one-pager to a full site with booking and content tools.", points: ["Mobile-first design", "Google-friendly setup", "Training to update it yourself"] },
  { name: "Custom Apps & Automation", ...priceOf("custom-apps"), body: "Billed against a written plan with a cap, so there are no surprises.", points: ["Weekly progress you can see", "You own the code & accounts", "Handover docs"] },
  { name: "Security Checkup", ...priceOf("security"), body: "A practical review with a ranked, plain-English fix list.", points: ["Accounts & logins review", "Website & software check", "Walk-through call"] },
  { name: "Social Marketing", ...priceOf("social"), body: "Planning, posts, and scheduling handled for you.", points: ["Monthly content plan", "Posts & short videos", "Simple monthly report"] },
];

function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title={<h1 className={heroTitle}>3BI pricing: straightforward, no surprises.</h1>}>
        Here's what things typically cost. Every project starts with a free chat and a written plan, so you'll know the number before we start.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="panel mb-6 flex items-start gap-3 p-5">
          <Gift className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="text-sm"><span className="font-semibold">First 30-minute chat is free.</span> <span className="text-muted-foreground">Bring your questions — we'll give you honest answers, even if that's "you don't need us."</span></p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.name} className={`panel flex flex-col p-6 ${t.featured ? "glow-ring border-primary/60" : ""}`}>
              {t.featured ? <span className="eyebrow">Most popular to start</span> : null}
              <h2 className="mt-1 text-lg font-semibold">{t.name}</h2>
              <p className="mt-3 font-display text-3xl font-bold">{t.price}</p>
              <p className="font-mono text-xs text-muted-foreground">{t.unit}</p>
              <p className="mt-3 text-sm text-muted-foreground">{t.body}</p>
              <ul className="mt-4 space-y-2">
                {t.points.map((p) => <li key={p} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{p}</li>)}
              </ul>
              <div className="mt-6 flex-1" />
              <Button asChild variant={t.featured ? "default" : "outline"}><Link to="/get-started">Get started</Link></Button>
            </div>
          ))}
          <div className="panel flex flex-col p-6">
            <h2 className="text-lg font-semibold">Voice (AI receptionist)</h2>
            <p className="mt-3 text-sm text-muted-foreground">Voice has its own home with plans and pricing.</p>
            <div className="mt-6 flex-1" />
            <Button asChild variant="outline"><a href="https://voice.3bi.io" target="_blank" rel="noopener">Visit voice.3bi.io <ArrowUpRight className="size-4" /></a></Button>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Prices are starting points; your written plan sets the final number. Third-party software fees are passed through at cost.</p>
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-4">
        <h2 className="text-2xl font-bold">Pricing questions</h2>
        <div className="mt-5"><FaqList items={faqs} /></div>
      </section>
      <CtaBand />
    </>
  );
}
