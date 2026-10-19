import { CredentialBadge } from "@/components/site/credential-badge";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interestOptions as serviceInterests } from "@/lib/services";
import { solutions, solutionBySlug } from "@/lib/solutions";

const interestOptions = [...serviceInterests, ...solutions.map((s) => `${s.name} (tool)`).filter((x) => !serviceInterests.includes(x))];
import { submitLead } from "@/lib/lead";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/get-started")({
  component: GetStarted,
  validateSearch: (s: Record<string, unknown>): { solution?: string } =>
    typeof s["solution"] === "string" && solutionBySlug(s["solution"]) ? { solution: s["solution"] } : {},
  head: () =>
    seo({
      title: "Get Started with 3BI — Free AI Consult | Durant, OK",
      description: "Tell us what you need in 3 quick steps and book a free 30-minute chat with 3BI, your local AI team in Durant, OK.",
      path: "/get-started",
    }),
});

const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];
const timelines = ["ASAP", "Within a month", "1–3 months", "Just exploring"];
const times = ["Morning", "Afternoon", "Evening", "Anytime"];
const prefs = ["Call", "Text", "Email"];
const KEY = "3bi-get-started";

type Form = {
  interests: string[]; company: string; teamSize: string; budget: string; timeline: string;
  name: string; email: string; phone: string; bestTime: string; contactPref: string; message: string;
};
const empty: Form = { interests: [], company: "", teamSize: "", budget: "", timeline: "", name: "", email: "", phone: "", bestTime: "", contactPref: "Email", message: "" };

function Choice({ options, value, onPick, multi }: { options: string[]; value: string | string[]; onPick: (v: string) => void; multi?: boolean }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => {
        const active = multi ? (value as string[]).includes(o) : value === o;
        return (
          <button key={o} type="button" aria-pressed={active} onClick={() => onPick(o)} className={`min-h-12 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${active ? "border-primary bg-primary/10" : "border-border hover:border-primary/60"}`}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

function GetStarted() {
  const { solution } = Route.useSearch();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());
  const [hp, setHp] = useState("");

  useEffect(() => {
    let saved: Form = empty;
    try { const s = localStorage.getItem(KEY); if (s) saved = { ...empty, ...JSON.parse(s) }; } catch { /* ignore */ }
    const pick = solution ? solutionBySlug(solution) : undefined;
    const tag = pick ? `${pick.name} (tool)` : "";
    setF(tag && !saved.interests.includes(tag) ? { ...saved, interests: [...saved.interests, tag] } : saved);
  }, [solution]);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(f)); } catch { /* ignore */ } }, [f]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (v: string) => set("interests", f.interests.includes(v) ? f.interests.filter((x) => x !== v) : [...f.interests, v]);

  const canNext = step === 0 ? f.interests.length > 0 : step === 1 ? true : f.name.trim() && /\S+@\S+\.\S+/.test(f.email);

  async function submit() {
    setStatus("sending");
    setError(null);
    const r = await submitLead({
      kind: "onboarding", name: f.name, email: f.email, phone: f.phone,
      company: [f.company, f.teamSize && `(${f.teamSize})`].filter(Boolean).join(" "),
      interests: f.interests, budget: f.budget, timeline: f.timeline, bestTime: f.bestTime, contactPref: f.contactPref,
      message: f.message, website: hp, startedAt,
    });
    if (r.ok) { setStatus("done"); try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
    else { setError(r.error ?? "Something went wrong."); setStatus("idle"); }
  }

  if (status === "done") {
    return (
      <section className="mx-auto max-w-2xl px-5 py-16 md:py-24" role="status">
        <CheckCircle2 className="size-10 text-primary" />
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">You're all set, {f.name.split(" ")[0] || "friend"}!</h1>
        <p className="mt-3 text-muted-foreground">Here's what happens next:</p>
        <ol className="mt-6 space-y-4">
          {[
            ["Check your inbox", "We just sent a confirmation to " + f.email + "."],
            ["We'll reach out", `Within one business day by ${f.contactPref.toLowerCase()} to pick a time for your free chat.`],
            ["Free 30-minute chat", "We talk through your goals and give you honest next steps."],
            ["Simple written plan", "If it makes sense, you get a clear plan and price. No pressure."],
          ].map(([t, b], i) => (
            <li key={t} className="panel flex gap-4 p-5"><span className="font-mono text-sm text-primary">0{i + 1}</span><span><span className="block font-semibold">{t}</span><span className="text-sm text-muted-foreground">{b}</span></span></li>
          ))}
        </ol>
        <div className="mt-6"><CredentialBadge text="Your project is handled by a Google Certified Developer" /></div>
        <div className="mt-8 flex flex-col gap-2 sm:flex-row">
          <Button asChild><Link to="/solutions">Browse our AI tools</Link></Button>
          <Button asChild variant="outline"><a href={PHONE_TEL}><Phone className="size-4" /> Can't wait? Call {PHONE_DISPLAY}</a></Button>
        </div>
      </section>
    );
  }

  const titles = ["What can we help with?", "Tell us a little about you", "How should we reach you?"];

  return (
    <section className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <p className="eyebrow">Get started · free</p>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{titles[step]}</h1>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-1.5 flex-1 rounded-full bg-surface" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label="Progress">
          <div className="h-1.5 rounded-full bg-primary transition-all" style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
        <span className="font-mono text-xs text-muted-foreground">Step {step + 1} of 3</span>
      </div>

      <div className="panel mt-6 space-y-6 p-5 md:p-8">
        {step === 0 ? (
          <>
            <p className="text-sm text-muted-foreground">Pick as many as you like.</p>
            <Choice multi options={interestOptions} value={f.interests} onPick={toggle} />
          </>
        ) : step === 1 ? (
          <>
            <div className="space-y-2"><Label htmlFor="company">Business name <span className="text-muted-foreground">(optional)</span></Label><Input id="company" value={f.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" className="h-11" /></div>
            <div className="space-y-2"><Label>Team size</Label><Choice options={["Just me", "2–10", "11–50", "50+"]} value={f.teamSize} onPick={(v) => set("teamSize", v)} /></div>
            <div className="space-y-2"><Label>Rough budget</Label><p className="text-xs text-muted-foreground">One-time or per month — whatever fits.</p><Choice options={budgets} value={f.budget} onPick={(v) => set("budget", v)} /></div>
            <div className="space-y-2"><Label>When would you like to start?</Label><Choice options={timelines} value={f.timeline} onPick={(v) => set("timeline", v)} /></div>
          </>
        ) : (
          <>
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="website" /></div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="name">Your name</Label><Input id="name" required value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className="h-11" /></div>
              <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" required inputMode="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className="h-11" /></div>
            </div>
            <div className="space-y-2"><Label htmlFor="phone">Phone <span className="text-muted-foreground">(optional)</span></Label><Input id="phone" type="tel" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" className="h-11" /></div>
            <div className="space-y-2"><Label>Best way to reach you</Label><Choice options={prefs} value={f.contactPref} onPick={(v) => set("contactPref", v)} /></div>
            <div className="space-y-2"><Label>Best time</Label><Choice options={times} value={f.bestTime} onPick={(v) => set("bestTime", v)} /></div>
            <div className="space-y-2"><Label htmlFor="message">Anything else? <span className="text-muted-foreground">(optional)</span></Label><Textarea id="message" rows={4} value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="What's eating your time, what you've tried, questions…" /></div>
          </>
        )}

        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
          {step > 0 ? <Button type="button" variant="ghost" size="lg" onClick={() => setStep(step - 1)}><ArrowLeft className="size-4" /> Back</Button> : <span />}
          {step < 2 ? (
            <Button type="button" size="lg" disabled={!canNext} onClick={() => setStep(step + 1)}>Next <ArrowRight className="size-4" /></Button>
          ) : (
            <Button type="button" size="lg" disabled={!canNext || status === "sending"} onClick={submit}>{status === "sending" ? "Sending…" : "Send & book my free chat"}</Button>
          )}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">Your answers save as you go. Prefer to talk? <a href={PHONE_TEL} className="underline">{PHONE_DISPLAY}</a></p>
    </section>
  );
}
