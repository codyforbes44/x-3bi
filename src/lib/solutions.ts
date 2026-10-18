import { CalendarCheck, Globe2, Briefcase, Cpu, ListChecks, PhoneCall, Smartphone, type LucideIcon } from "lucide-react";

export type Solution = {
  slug: string;
  name: string;
  url: string;
  icon: LucideIcon;
  tagline: string;
  forWho: string;
  bullets: string[];
  pairsWith: string;
  pairNote: string;
  service: string;
  starter?: boolean;
  priceNote?: string;
};

export const solutions: Solution[] = [
  {
    slug: "bookme",
    name: "BookMe",
    url: "https://bookme.3bi.io",
    icon: CalendarCheck,
    tagline: "Customers book themselves online. No more phone tag.",
    forWho: "Salons, clinics, contractors, and anyone who runs on appointments.",
    bullets: ["A simple booking page you can share anywhere", "Reminders that cut down on no-shows", "Your calendar stays up to date on its own"],
    pairsWith: "voice",
    pairNote: "Voice can book callers straight into BookMe.",
    service: "websites",
    starter: true,
  },
  {
    slug: "browser",
    name: "Browser",
    url: "https://browser.3bi.io",
    icon: Globe2,
    tagline: "Get answers from the web in minutes, not hours.",
    forWho: "Shops, offices, and nonprofits doing lots of online research.",
    bullets: ["Ask a question in plain English", "Get short summaries of long pages", "Compare options side by side"],
    pairsWith: "office",
    pairNote: "Send what you find straight into Office to write it up.",
    service: "ai-setup",
  },
  {
    slug: "office",
    name: "Office",
    url: "https://office.3bi.io",
    icon: Briefcase,
    tagline: "Emails, documents, and paperwork done in half the time.",
    forWho: "Small offices, clinics, and nonprofits buried in paperwork.",
    bullets: ["Draft emails and letters in your voice", "Turn notes into clean documents", "Summarize long files fast"],
    pairsWith: "planit",
    pairNote: "Turn meeting notes into tasks in PlanIt.",
    service: "automation",
  },
  {
    slug: "os",
    name: "OS",
    url: "https://os.3bi.io",
    icon: Cpu,
    tagline: "One home base for all your tools and AI helpers.",
    forWho: "Owners juggling too many apps, logins, and tabs.",
    bullets: ["See your tools in one place", "Connect the other 3BI solutions together", "Fewer logins, less switching"],
    pairsWith: "office",
    pairNote: "The hub that ties BookMe, Office, PlanIt, and Voice together.",
    service: "custom-apps",
  },
  {
    slug: "planit",
    name: "PlanIt",
    url: "https://planit.3bi.io",
    icon: ListChecks,
    tagline: "Plans and to-dos that actually get followed.",
    forWho: "Contractors, crews, and teams with lots of moving parts.",
    bullets: ["Break big jobs into simple steps", "Friendly nudges when things slip", "Everyone sees what's next"],
    pairsWith: "office",
    pairNote: "Pairs with Office to turn paperwork into action items.",
    service: "automation",
  },
  {
    slug: "voice",
    name: "Voice",
    url: "https://voice.3bi.io",
    icon: PhoneCall,
    tagline: "A 24/7 AI receptionist that never misses a call.",
    forWho: "Salons, contractors, and clinics missing calls after hours or during the rush.",
    bullets: ["Answers calls day and night", "Books appointments and takes messages", "Sends you a quick summary of every call"],
    pairsWith: "bookme",
    pairNote: "Books callers right into BookMe.",
    service: "automation",
    starter: true,
  },
  {
    slug: "sixvox",
    name: "SixVox",
    url: "https://sixvox.3bi.io",
    icon: Smartphone,
    tagline: "The business line that picks up when you can't.",
    forWho: "Plumbers, HVAC, electricians, cleaners, handymen, landscapers, and crews of 2–5.",
    bullets: ["Answers calls while you're on a job", "Books the job into your calendar and texts a confirmation", "Texts back every missed caller and screens spam"],
    pairsWith: "voice",
    pairNote: "SixVox is built for trades crews; Voice is the full AI receptionist for bigger teams.",
    service: "automation",
    starter: true,
    priceNote: "From $29/mo · 14 days free",
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
