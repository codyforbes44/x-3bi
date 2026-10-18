import { useEffect, useState } from "react";

const PROMPT = "Build a real estate website";

export function BrowserCreateDemo() {
  const [n, setN] = useState(PROMPT.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setN(0);
    const t = setInterval(() => {
      i = i >= PROMPT.length + 40 ? 0 : i + 1;
      setN(Math.min(i, PROMPT.length));
    }, 90);
    return () => clearInterval(t);
  }, []);
  const done = n >= PROMPT.length;
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border border-primary/25 bg-background shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-surface/60 px-3 py-2">
        <span className="flex gap-1"><i className="size-2 rounded-full bg-muted-foreground/40" /><i className="size-2 rounded-full bg-muted-foreground/40" /><i className="size-2 rounded-full bg-muted-foreground/40" /></span>
        <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
          <span className="rounded bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">CREATE</span>
          <span className="truncate text-foreground">{PROMPT.slice(0, n)}<span className="animate-pulse text-primary">|</span></span>
        </div>
        <span className="hidden items-center gap-1 text-[10px] sm:flex"><span className="text-muted-foreground">Web</span><span className="relative h-3 w-6 rounded-full bg-primary"><span className="absolute right-0.5 top-0.5 size-2 rounded-full bg-background" /></span><span className="text-primary">Create</span></span>
      </div>
      <div className={`space-y-3 p-5 transition-opacity duration-700 ${done ? "opacity-100" : "opacity-20"}`}>
        <div className="flex items-center justify-between"><div className="h-3 w-24 rounded bg-primary/60" /><div className="flex gap-2">{[0, 1, 2].map((k) => <div key={k} className="h-2 w-8 rounded bg-muted-foreground/30" />)}</div></div>
        <div className="h-6 w-3/4 rounded bg-foreground/80" />
        <div className="h-6 w-1/2 rounded bg-primary/70" />
        <div className="h-2 w-2/3 rounded bg-muted-foreground/30" />
        <div className="h-8 w-full rounded-md border border-border" />
        <div className="grid grid-cols-3 gap-2 pt-1">{[0, 1, 2].map((k) => <div key={k} className="h-16 rounded-md bg-surface" />)}</div>
      </div>
    </div>
  );
}
