import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Loader2, Phone, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

type Advice = {
  summary: string;
  services: { slug: string; why: string }[];
  solutions: { slug: string; why: string }[];
  nextStep: { action: "free_chat" | "get_started" | "try_tool" | "call"; text: string };
};

const examples = [
  "I run a 3-person HVAC company and miss calls while on jobs.",
  "My salon needs a website where people can book online.",
  "We re-type the same customer info into 3 spreadsheets every week.",
];

export function ProjectAdvisor() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [advice, setAdvice] = useState<Advice | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true); setError(""); setAdvice(null);
    try {
      const res = await fetch("/api/public/advise", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ description: text }) });
      const json = await res.json().catch(() => ({ error: "Something went wrong." }));
      if (!res.ok) setError(json.error ?? "Something went wrong."); else setAdvice(json);
    } catch {
      setError(`Couldn't reach us. Try again or call ${PHONE_DISPLAY}.`);
    } finally { setLoading(false); }
  }

  const firstTool = advice?.solutions.map((s) => solutions.find((x) => x.slug === s.slug)).find(Boolean);
  const interests = advice ? [...advice.services.map((s) => s.slug), ...advice.solutions.map((s) => s.slug)] : [];

  return (
    <div className="panel p-5 md:p-8">
      <form onSubmit={onSubmit} className="space-y-3">
        <label htmlFor="advisor-text" className="text-sm font-medium">Describe your project or problem</label>
        <Textarea id="advisor-text" value={text} onChange={(e) => setText(e.target.value)} maxLength={1500} rows={4} placeholder="e.g. I own a small landscaping business and spend my evenings returning calls…" />
        <div className="flex flex-wrap gap-2">
          {examples.map((ex) => (
            <button key={ex} type="button" onClick={() => setText(ex)} className="min-h-9 rounded-full border border-border px-3 text-xs text-muted-foreground hover:border-primary/60 hover:text-foreground">{ex}</button>
          ))}
        </div>
        <Button type="submit" size="lg" disabled={loading || text.trim().length < 10} className="w-full sm:w-auto">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Thinking it over…</> : <><Wand2 className="size-4" /> Get my recommendation</>}
        </Button>
        <p className="text-xs text-muted-foreground">AI suggestions to get you started — a real person at 3BI will always confirm the details.</p>
      </form>

      {error ? <p role="alert" className="mt-4 text-sm text-destructive">{error}</p> : null}

      {advice ? (
        <div className="mt-6 space-y-4 border-t border-border pt-6" aria-live="polite">
          <p className="text-muted-foreground">{advice.summary}</p>
          {advice.services.length ? <p className="eyebrow">Services that fit</p> : null}
          <div className="grid gap-2 sm:grid-cols-2">
            {advice.services.map((r) => {
              const s = services.find((x) => x.slug === r.slug);
              if (!s) return null;
              return (
                <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="flex items-start gap-3 rounded-lg border border-primary/50 bg-primary/5 p-4">
                  <s.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span><span className="block font-medium">{s.title}</span><span className="text-sm text-muted-foreground">{r.why}</span></span>
                </Link>
              );
            })}
          </div>
          {advice.solutions.length ? <p className="eyebrow">Tools to look at</p> : null}
          <div className="grid gap-2 sm:grid-cols-2">
            {advice.solutions.map((r) => {
              const s = solutions.find((x) => x.slug === r.slug);
              if (!s) return null;
              return (
                <a key={s.slug} href={s.url} target="_blank" rel="noopener" className="flex items-start gap-3 rounded-lg border border-border p-4 hover:border-primary/60">
                  <s.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span><span className="flex items-center gap-1 font-medium">{s.name} <ArrowUpRight className="size-3" /></span><span className="text-sm text-muted-foreground">{r.why}</span></span>
                </a>
              );
            })}
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="eyebrow">Suggested next step</p>
            <p className="mt-2">{advice.nextStep.text}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              {advice.nextStep.action === "call" ? (
                <Button asChild size="lg"><a href={PHONE_TEL}><Phone className="size-4" /> Call {PHONE_DISPLAY}</a></Button>
              ) : advice.nextStep.action === "try_tool" && firstTool ? (
                <Button asChild size="lg"><a href={firstTool.url} target="_blank" rel="noopener">Try {firstTool.name} <ArrowUpRight className="size-4" /></a></Button>
              ) : (
                <Button asChild size="lg"><Link to="/get-started" search={{ solution: interests.find((i) => solutions.some((s) => s.slug === i)) } as never}>{advice.nextStep.action === "free_chat" ? "Book a free 30-min chat" : "Get started"} <ArrowRight className="size-4" /></Link></Button>
              )}
              <Button asChild size="lg" variant="outline"><Link to="/get-started">Talk it through with us</Link></Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
