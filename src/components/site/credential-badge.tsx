import { BadgeCheck } from "lucide-react";
import { CREDENTIAL } from "@/lib/contact";

export function CredentialBadge({ text = `Built by a ${CREDENTIAL.label}` }: { text?: string }) {
  return (
    <a
      href={CREDENTIAL.url}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/60"
    >
      <BadgeCheck className="size-4 text-primary" /> {text}
    </a>
  );
}
