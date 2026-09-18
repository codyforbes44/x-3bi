import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-[#010c14]/95 p-3 backdrop-blur-xl md:hidden">
      <div className="flex gap-2">
        <Link
          to="/contact"
          className="flex min-h-11 flex-1 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
        >
          Book a consult
        </Link>
        <a
          href="tel:+18888841091"
          aria-label="Call 3BI at 1-888-884-1091"
          className="grid min-h-11 min-w-11 place-items-center rounded-md border border-border text-foreground"
        >
          <Phone className="size-5" />
        </a>
      </div>
    </div>
  );
}
