import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { solutions } from "@/lib/solutions";
import { services } from "@/lib/services";
import { submitLead } from "@/lib/lead";
import { Honeypot } from "./lead-bits";

const goals = [
  { id: "calls", label: "Stop missing calls & bookings", solutions: ["sixvox", "voice", "bookme"], service: "automation" },
  { id: "time", label: "Save time on busywork", solutions: ["office", "planit"], service: "automation" },
  { id: "online", label: "Get found online", solutions: ["bookme"], service: "websites" },
  { id: "learn", label: "Just learn what AI can do", solutions: ["browser", "office"], service: "ai-setup" },
  { id: "build", label: "Build an app or tool", solutions: ["os"], service: "custom-apps" },
  { id: "safe", label: "Make sure we're secure", solutions: ["os"], service: "security" },
];
const sizes = ["Just me", "2–10 people", "11–50 people", "50+"];
const comfort = ["Brand new to AI", "Tried a few things", "Pretty comfortable"];

export function StartHelper() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<(typeof goals)[number] | null>(null);
  const [size, setSize] = useState("");
  const [level, setLevel] = useState("");
  const [sent, setSent] = useState(false);
  const [startedAt] = useState(() => Date.now());

  const reset = () => { setStep(0); setGoal(null); setSize(""); setLevel(""); setSent(false); };
  const recSolutions = goal ? solutions.filter((s) => goal.solutions.includes(s.slug)) : [];
  const recService = services.find((s) => s.slug === (level === "Brand new to AI" ? "ai-setup" : goal?.service));

  async function onEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = await submitLead({
      kind: "helper",
      email: String(f.get("email") ?? ""),
      company: size,
      interests: [goal?.label ?? "", ...recSolutions.map((s) => s.name), recService?.title ?? ""].filter(Boolean),
      message: `Comfort level: ${level}`,
      website: String(f.get("website") ?? ""),
      startedAt,
    });
    if (r.ok) setSent(true);
  }

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) => (
    <button type="button" onClick={onClick} aria-pressed={active} className={`min-h-12 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${active ? "border-primary bg-primary/10 text-foreground" : "border-border hover:border-primary/60"}`}>
      {children}
    </button>
  );

  return (
    <div className="panel p-5 md:p-8">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-muted-foreground">{step < 3 ? `Question ${step + 1} of 3` : "Here's our suggestion"}</p>
        {step > 0 ? <button type="button" onClick={reset} className="flex min-h-9 items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><RotateCcw className="size-3" /> Start over</button> : null}
      </div>
      <div className="mt-3 h-1 rounded-full bg-surface"><div className="h-1 rounded-full bg-primary transition-all" style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>

      {step === 0 ? (
        <>
          <h3 className="mt-6 text-xl font-semibold">What would help most right now?</h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {goals.map((g) => <Chip key={g.id} active={goal?.id === g.id} onClick={() => { setGoal(g); setStep(1); }}>{g.label}</Chip>)}
          </div>
        </>
      ) : step === 1 ? (
        <>
          <h3 className="mt-6 text-xl font-semibold">How big is your team?</h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {sizes.map((s) => <Chip key={s} active={size === s} onClick={() => { setSize(s); setStep(2); }}>{s}</Chip>)}
          </div>
        </>
      ) : step === 2 ? (
        <>
          <h3 className="mt-6 text-xl font-semibold">How comfortable are you with AI?</h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {comfort.map((c) => <Chip key={c} active={level === c} onClick={() => { setLevel(c); setStep(3); }}>{c}</Chip>)}
          </div>
        </>
      ) : (
        <div className="mt-6 space-y-4">
          <h3 className="text-xl font-semibold">Good place to start:</h3>
          {recService ? (
            <Link to="/services/$slug" params={{ slug: recService.slug }} className="flex items-start gap-3 rounded-lg border border-primary/50 bg-primary/5 p-4">
              <recService.icon className="mt-0.5 size-5 text-primary" />
              <span><span className="block font-medium">{recService.title}</span><span className="text-sm text-muted-foreground">{recService.short}</span></span>
            </Link>
          ) : null}
          <div className="grid gap-2 sm:grid-cols-2">
            {recSolutions.map((s) => (
              <a key={s.slug} href={s.url} target="_blank" rel="noopener" className="flex items-start gap-3 rounded-lg border border-border p-4 hover:border-primary/60">
                <s.icon className="mt-0.5 size-5 text-primary" />
                <span><span className="flex items-center gap-1 font-medium">{s.name} <ArrowUpRight className="size-3" /></span><span className="text-sm text-muted-foreground">{s.tagline}</span></span>
              </a>
            ))}
          </div>
          <Button asChild size="lg" className="w-full sm:w-auto"><Link to="/get-started">Talk it through with us <ArrowRight className="size-4" /></Link></Button>
          {sent ? (
            <p className="text-sm text-primary">Sent! We'll follow up with a few ideas.</p>
          ) : (
            <form onSubmit={onEmail} className="relative flex flex-col gap-2 sm:flex-row">
              <Honeypot />
              <Input name="email" type="email" required placeholder="Email me these ideas" aria-label="Email address" className="h-11" autoComplete="email" />
              <Button type="submit" variant="outline" className="h-11">Send</Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
