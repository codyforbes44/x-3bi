import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PhoneCall, Check, Mic, GitBranch, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/voice-ai")({
  component: VoiceAiPage,
  head: () => ({
    meta: [
      { title: "Voice AI on Twilio — Neural Voice Agents | Ʒʙɪ" },
      {
        name: "description",
        content:
          "3BI builds neural-voice AI agents on Twilio carrier infrastructure: answering, qualifying, routing, and logging every call with full transcripts.",
      },
      { property: "og:title", content: "Voice AI on Twilio | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content:
          "Neural voice agents on Twilio: provisioning, routing, transfers, transcripts, and CRM handoff.",
      },
      { property: "og:url", content: "https://3bi.io/voice-ai" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/voice-ai" }],
  }),
});

const useCases = [
  ["Inbound reception", "Answer on the first ring, identify intent, and route to the right person or queue."],
  ["Lead qualification", "Capture contact details and qualifying answers, then hand a structured record to sales."],
  ["Appointment handling", "Book, confirm, and reschedule against your live calendar availability."],
  ["After-hours coverage", "Full coverage outside business hours with escalation rules for urgent calls."],
  ["Outbound follow-up", "Consent-based callbacks and reminders with clear opt-out handling."],
  ["Overflow & spillover", "Catch calls your team can't reach instead of dropping them to voicemail."],
];

const stack = [
  { icon: PhoneCall, title: "Twilio carrier layer", body: "Numbers, SIP, call control, recordings, and delivery you can audit line by line." },
  { icon: Mic, title: "Neural voice", body: "Natural low-latency speech with a persona tuned to your brand and vocabulary." },
  { icon: GitBranch, title: "Deterministic routing", body: "Scripted guardrails and transfer rules — the agent never improvises past its lane." },
  { icon: FileText, title: "Full record", body: "Transcripts, recordings, outcomes, and structured fields pushed into your systems." },
];

function VoiceAiPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          className="pointer-events-none absolute -top-32 right-0 size-[30rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--primary) 24%, transparent), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Voice AI</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold md:text-5xl">
            A neural voice agent on real carrier infrastructure.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
            Built on Twilio, not a closed reseller layer. You keep the number, the call
            records, and the ability to move. We handle the persona, the logic, and the
            integration work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/contact">
                Request a demo line <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/pricing">Voice AI pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">Architecture</p>
        <h2 className="mt-3 text-3xl font-bold">What the stack is made of</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {stack.map((s) => (
            <div key={s.title} className="panel p-6">
              <s.icon className="size-5 text-primary" />
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Use cases</p>
          <h2 className="mt-3 text-3xl font-bold">Where it earns its keep</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {useCases.map(([title, body]) => (
              <div key={title}>
                <h3 className="flex items-center gap-2 font-semibold">
                  <Check className="size-4 text-primary" />
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Provisioning</p>
            <h2 className="mt-3 text-3xl font-bold">From kickoff to live line</h2>
            <ol className="mt-8 space-y-6">
              {[
                ["Discovery", "Call flows, escalation rules, tone, and the systems the agent must write into."],
                ["Provision", "Twilio numbers and routing configured in an account you own."],
                ["Tune", "Persona, script guardrails, and transfer logic tested against recorded scenarios."],
                ["Launch", "Go live with monitoring, transcripts, and a weekly review of real calls."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="font-mono text-xs text-primary">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="panel glow-ring self-start p-8">
            <h2 className="text-xl font-semibold">Compliance is part of the build</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Calls are disclosed as automated where required, consent and opt-out
              handling is built into outbound flows, and recording notices follow the
              jurisdictions you operate in. Our messaging and voice consent terms are
              published and apply to every deployment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/contact">Provision a line</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/twilio-consent">Read consent terms</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
