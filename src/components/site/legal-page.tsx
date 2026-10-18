import type { ReactNode } from "react";

export const legalTitle = "mt-4 text-4xl font-bold";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: ReactNode;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-3xl px-5 py-16">
          <p className="eyebrow">Legal</p>
          {title}
          <p className="mt-3 font-mono text-xs text-muted-foreground">{updated}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-14">
        <div className="legal-body space-y-4 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </section>
    </>
  );
}
