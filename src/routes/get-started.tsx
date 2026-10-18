import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { interests, site, solutions } from "@/lib/site-content";
import { seo } from "@/components/site/blocks";

export const Route = createFileRoute("/get-started")({
  component: GetStarted,
  head: () => seo("/get-started", "Get Started with AI — Free Consult | Ʒʙɪ", "Answer a few quick questions and 3BI will reach out with a plan. Free 30-minute consult, Durant, OK."),
});

const KEY = "3bi-get-started";
type Data = { interest: string; businessType: string; teamSize: string; timeline: string; budget: string; name: string; email: string; phone: string; company: string; contactPref: string; message: string };
const empty: Data = { interest: "", businessType: "", teamSize: "", timeline: "", budget: "", name: "", email: "", phone: "", company: "", contactPref: "Call", message: "" };

const contactSchema = z.object({ name: z.string().trim().min(1, "Please add your name"), email: z.string().trim().email("Please add a valid email") });

function Choice({ options, value, onPick }: { options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(o)}
          className={`min-h-12 rounded-md border px-4 text-left text-sm transition-colors ${value === o ? "border-primary bg-accent" : "border-border hover:border-primary/60"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

function GetStarted() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setD({ ...empty, ...JSON.parse(saved) });
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* ignore */ }
  }, [d]);

  const set = (k: keyof Data) => (v: string) => setD((p) => ({ ...p, [k]: v }));
  const total = 4;
  const canNext = [!!d.interest, !!d.businessType && !!d.teamSize, !!d.timeline && !!d.budget, true][step];

  async function submit() {
    const check = contactSchema.safeParse(d);
    if (!check.success) { setErr(check.error.issues[0]?.message ?? "Please check your details"); return; }
    setErr(null); setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, message: d.message || `Interested in: ${d.interest}` }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error);
      localStorage.removeItem(KEY);
      setSent(true);
      window.scrollTo({ top: 0 });
    } catch (e) {
      setErr(e instanceof Error && e.message ? e.message : "Something went wrong. Give us a call instead?");
    } finally { setSending(false); }
  }

  const bookme = solutions.find((s) => s.slug === "bookme")!.url;

  if (sent) {
    return (
      <section className="mx-auto max-w-xl px-5 py-16 text-center">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h1 className="mt-4 text-3xl font-bold">You're all set, {d.name.split(" ")[0]}!</h1>
        <p className="mt-3 text-muted-foreground">We'll reach out by {d.contactPref.toLowerCase()} within one business day. Here's what happens next:</p>
        <ol className="panel mt-6 space-y-3 p-6 text-left text-sm">
          <li><span className="font-mono text-primary">1.</span> We review your answers.</li>
          <li><span className="font-mono text-primary">2.</span> Free 30-minute chat to dig in.</li>
          <li><span className="font-mono text-primary">3.</span> You get a simple written plan and price.</li>
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg"><a href={bookme} target="_blank" rel="noopener noreferrer"><CalendarCheck className="size-4" /> Book a time now</a></Button>
          <Button asChild size="lg" variant="outline"><a href={site.phoneHref}><Phone className="size-4" /> Call {site.phone}</a></Button>
        </div>
        <Link to="/solutions" className="mt-6 inline-block text-sm text-primary">Browse solutions while you wait →</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-xl px-5 py-10 md:py-16">
      <p className="eyebrow">Get started · free</p>
      <h1 className="mt-3 text-3xl font-bold">Let's find the right fit.</h1>
      <p className="mt-2 text-sm text-muted-foreground">Takes about a minute. Your answers save as you go.</p>
      <div className="mt-6">
        <Progress value={((step + 1) / total) * 100} aria-label={`Step ${step + 1} of ${total}`} />
        <p className="mt-2 font-mono text-xs text-muted-foreground">Step {step + 1} of {total}</p>
      </div>

      <div className="panel mt-6 p-5 md:p-7" aria-live="polite">
        {step === 0 ? (
          <>
            <h2 className="text-lg font-semibold">What can we help with?</h2>
            <div className="mt-4"><Choice options={interests} value={d.interest} onPick={set("interest")} /></div>
          </>
        ) : step === 1 ? (
          <>
            <h2 className="text-lg font-semibold">Tell us about your business</h2>
            <p className="mt-4 text-sm text-muted-foreground">Type of business</p>
            <div className="mt-2"><Choice options={["Retail / shop", "Services / trades", "Health / wellness", "Professional office", "Nonprofit / church", "Other"]} value={d.businessType} onPick={set("businessType")} /></div>
            <p className="mt-5 text-sm text-muted-foreground">Team size</p>
            <div className="mt-2"><Choice options={["Just me", "2–10", "11–50", "50+"]} value={d.teamSize} onPick={set("teamSize")} /></div>
          </>
        ) : step === 2 ? (
          <>
            <h2 className="text-lg font-semibold">Timing & budget</h2>
            <p className="mt-4 text-sm text-muted-foreground">When do you want to start?</p>
            <div className="mt-2"><Choice options={["ASAP", "This month", "In 1–3 months", "Just exploring"]} value={d.timeline} onPick={set("timeline")} /></div>
            <p className="mt-5 text-sm text-muted-foreground">Rough budget</p>
            <div className="mt-2"><Choice options={["Under $1k", "$1k–$5k", "$5k–$15k", "$15k+", "Not sure yet"]} value={d.budget} onPick={set("budget")} /></div>
          </>
        ) : (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">How do we reach you?</h2>
            <div><Label htmlFor="gs-name">Name</Label><Input id="gs-name" autoComplete="name" className="mt-1.5 h-11" value={d.name} onChange={(e) => set("name")(e.target.value)} /></div>
            <div><Label htmlFor="gs-email">Email</Label><Input id="gs-email" type="email" inputMode="email" autoComplete="email" className="mt-1.5 h-11" value={d.email} onChange={(e) => set("email")(e.target.value)} /></div>
            <div><Label htmlFor="gs-phone">Phone (optional)</Label><Input id="gs-phone" type="tel" inputMode="tel" autoComplete="tel" className="mt-1.5 h-11" value={d.phone} onChange={(e) => set("phone")(e.target.value)} /></div>
            <div><Label htmlFor="gs-company">Business name (optional)</Label><Input id="gs-company" autoComplete="organization" className="mt-1.5 h-11" value={d.company} onChange={(e) => set("company")(e.target.value)} /></div>
            <div><p className="text-sm font-medium">Best way to reach you</p><div className="mt-2"><Choice options={["Call", "Text", "Email"]} value={d.contactPref} onPick={set("contactPref")} /></div></div>
            <div><Label htmlFor="gs-msg">Anything else? (optional)</Label><Textarea id="gs-msg" className="mt-1.5" rows={3} value={d.message} onChange={(e) => set("message")(e.target.value)} /></div>
            {err ? <p role="alert" className="text-sm text-destructive">{err}</p> : null}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="min-h-11">
            <ArrowLeft className="size-4" /> Back
          </Button>
          {step < total - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)} disabled={!canNext} className="min-h-11">Next <ArrowRight className="size-4" /></Button>
          ) : (
            <Button onClick={submit} disabled={sending} className="min-h-11">{sending ? "Sending…" : "Send it"}</Button>
          )}
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Rather just talk? <a href={site.phoneHref} className="text-primary">Call {site.phone}</a>
      </p>
    </section>
  );
}
