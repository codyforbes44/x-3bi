import { CalendarCheck, Globe2, Briefcase, Cpu, ListChecks, PhoneCall, type LucideIcon } from "lucide-react";

export type Solution = {
  slug: string;
  name: string;
  url: string;
  icon: LucideIcon;
  tagline: string;
  forWho: string;
};

// One-liners are kept general until final product descriptions are supplied.
export const solutions: Solution[] = [
  {
    slug: "bookme",
    name: "BookMe",
    url: "https://bookme.3bi.io",
    icon: CalendarCheck,
    tagline: "Let customers book time with you online — no phone tag.",
    forWho: "Service businesses, consultants, and anyone running on appointments.",
  },
  {
    slug: "browser",
    name: "Browser",
    url: "https://browser.3bi.io",
    icon: Globe2,
    tagline: "An AI helper for the web: research, summarize, and get answers faster.",
    forWho: "Anyone who spends their day digging through websites.",
  },
  {
    slug: "office",
    name: "Office",
    url: "https://office.3bi.io",
    icon: Briefcase,
    tagline: "AI for everyday office work: emails, documents, and busywork.",
    forWho: "Small teams who want their paperwork done faster.",
  },
  {
    slug: "os",
    name: "OS",
    url: "https://os.3bi.io",
    icon: Cpu,
    tagline: "One home base for your business tools and AI helpers.",
    forWho: "Owners juggling too many apps and logins.",
  },
  {
    slug: "planit",
    name: "PlanIt",
    url: "https://planit.3bi.io",
    icon: ListChecks,
    tagline: "Plan projects and to-dos, with AI keeping things on track.",
    forWho: "Teams and solo folks who want a plan that actually gets followed.",
  },
  {
    slug: "voice",
    name: "Voice",
    url: "https://voice.3bi.io",
    icon: PhoneCall,
    tagline: "An AI receptionist that answers calls, books, and takes messages 24/7.",
    forWho: "Businesses missing calls after hours or during the rush.",
  },
];
