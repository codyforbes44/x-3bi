import { cn } from "@/lib/utils";
import type { Solution } from "@/lib/solutions";

export function SolutionImage({ s, className, eager }: { s: Solution; className?: string; eager?: boolean }) {
  return (
    <div className={cn("relative aspect-[1200/630] overflow-hidden rounded-lg border border-primary/20 bg-surface", className)}>
      {s.image ? (
        <img src={s.image} alt={s.imageAlt ?? s.name} width={1200} height={630} loading={eager ? "eager" : "lazy"} decoding="async" className="size-full object-cover" />
      ) : (
        <div className="grid size-full place-items-center grid-bg">
          <s.icon className="size-10 text-primary" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
