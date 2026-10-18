import { Link } from "@tanstack/react-router";
import { MessageSquare, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_SMS, PHONE_TEL } from "@/lib/contact";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <div className="flex gap-2">
        <Link to="/get-started" className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground">
          Get started
        </Link>
        <a href={PHONE_TEL} aria-label={`Call 3BI at ${PHONE_DISPLAY}`} className="grid min-h-11 min-w-11 place-items-center rounded-md border border-border">
          <Phone className="size-5" />
        </a>
        <a href={PHONE_SMS} aria-label={`Text 3BI at ${PHONE_DISPLAY}`} className="grid min-h-11 min-w-11 place-items-center rounded-md border border-border">
          <MessageSquare className="size-5" />
        </a>
      </div>
    </div>
  );
}
