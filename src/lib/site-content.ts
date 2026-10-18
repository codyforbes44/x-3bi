import {
  Globe,
  Boxes,
  Workflow,
  ShieldCheck,
  Megaphone,
  GraduationCap,
  CalendarCheck,
  Compass,
  FileText,
  Cpu,
  ListChecks,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Ʒʙɪ",
  legalName: "3BI",
  url: "https://3bi.io",
  email: "support@3bi.io",
  phone: "580-238-4777",
  phoneHref: "tel:+15802384777",
  smsHref: "sms:+15802384777",
  city: "Durant",
  region: "OK",
  country: "US",
  areaServed: ["Durant, OK", "Texoma", "Remote across the US"],
};

export type Solution = {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  forWho: string;
  features: string[];
  url: string;
  tags: ("save-time" | "customers" | "office" | "phones" | "planning" | "tech")[];
};

export const solutions: Solution[] = [
  {
    slug: "bookme",
    name: "BookMe",
    icon: CalendarCheck,
    tagline: "Online booking that just works",
    description:
      "Let customers book you 24/7 without the phone tag. Reminders go out automatically, so fewer no-shows.",
    forWho: "Salons, shops, consultants, anyone who takes appointments.",
    features: ["Your own booking page", "Text & email reminders", "Calendar sync", "Easy reschedules"],
    url: "https://bookme3bi.io",
    tags: ["customers", "save-time"],
  },
  {
    slug: "browser",
    name: "Browser",
    icon: Compass,
    tagline: "A smarter way to work the web",
    description:
      "An AI-assisted browser that helps you research, summarize, and fill in the boring stuff faster.",
    forWho: "Anyone who lives in browser tabs all day.",
    features: ["Page summaries", "AI research help", "Form autofill helpers", "Private by default"],
    url: "https://browser3bi.io",
    tags: ["save-time", "tech"],
  },
  {
    slug: "office",
    name: "Office",
    icon: FileText,
    tagline: "Docs, sheets & email with an AI sidekick",
    description:
      "Write, organize, and reply faster. Office helps draft documents and keep your paperwork in one place.",
    forWho: "Small teams drowning in documents and email.",
    features: ["AI drafting", "Shared docs & files", "Templates for common tasks", "Works on any device"],
    url: "https://office3bi.io",
    tags: ["office", "save-time"],
  },
  {
    slug: "os",
    name: "OS",
    icon: Cpu,
    tagline: "Your business, run from one place",
    description:
      "A home base that ties your tools together so information isn't scattered across ten apps.",
    forWho: "Owners who want one dashboard for the whole operation.",
    features: ["Connects your apps", "One login", "Simple automations", "You own your data"],
    url: "https://os3bi.io",
    tags: ["tech", "office"],
  },
  {
    slug: "planit",
    name: "PlanIt",
    icon: ListChecks,
    tagline: "Plans, projects & to-dos — sorted",
    description:
      "Turn big ideas into simple steps. PlanIt keeps projects moving and everyone on the same page.",
    forWho: "Teams juggling projects, events, or jobs.",
    features: ["AI-built project plans", "Task lists & due dates", "Team updates", "Progress at a glance"],
    url: "https://planit3bi.io",
    tags: ["planning", "office"],
  },
  {
    slug: "voice",
    name: "Voice",
    icon: PhoneCall,
    tagline: "An AI receptionist that never misses a call",
    description:
      "Answers your phone, books appointments, takes messages, and sends hot leads straight to you.",
    forWho: "Any business that loses money to missed calls.",
    features: ["Answers 24/7", "Books & routes calls", "Call summaries by text", "Sounds natural"],
    url: "https://voice.3bi.io",
    tags: ["phones", "customers"],
  },
];

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  deliverables: string[];
  timeline: string;
  startingAt: string;
};

export const services: Service[] = [
  {
    slug: "ai-setup",
    title: "AI Setup & Training",
    icon: GraduationCap,
    summary: "New to AI? We'll set up the right tools and show your team how to actually use them.",
    deliverables: ["Quick look at where AI helps you most", "Tool setup on your accounts", "Hands-on team training", "Cheat sheets you keep"],
    timeline: "1–2 weeks",
    startingAt: "$750",
  },
  {
    slug: "websites",
    title: "Websites",
    icon: Globe,
    summary: "Fast, good-looking sites that show up on Google and turn visitors into customers.",
    deliverables: ["Custom design that fits your brand", "Mobile-first & lightning fast", "Google-ready setup", "Easy updates later"],
    timeline: "2–6 weeks",
    startingAt: "$2,500",
  },
  {
    slug: "custom-apps",
    title: "Custom Apps",
    icon: Boxes,
    summary: "Portals, dashboards, and tools built around how you actually do business.",
    deliverables: ["Logins & user roles", "Payments & integrations", "Reports that make sense", "Full handover — you own it"],
    timeline: "4–12 weeks",
    startingAt: "$125/hr",
  },
  {
    slug: "automation",
    title: "Automation",
    icon: Workflow,
    summary: "Let software handle the copy-paste busywork so your people can do real work.",
    deliverables: ["Map what's eating your time", "AI helpers with a human OK step", "Your apps talking to each other", "Alerts if anything breaks"],
    timeline: "1–4 weeks",
    startingAt: "$125/hr",
  },
  {
    slug: "security",
    title: "Security Checkups",
    icon: ShieldCheck,
    summary: "A plain-English look at what could go wrong — and a short list to fix it.",
    deliverables: ["Accounts & passwords review", "Website & email check", "Backups sanity check", "Prioritized fix list"],
    timeline: "1 week",
    startingAt: "$950",
  },
  {
    slug: "social",
    title: "Social Marketing",
    icon: Megaphone,
    summary: "Consistent posts that sound like you, with AI doing the heavy lifting.",
    deliverables: ["Content plan", "Posts & short videos", "Scheduling done for you", "Monthly results recap"],
    timeline: "Ongoing",
    startingAt: "$750/mo",
  },
];

export type Project = {
  name: string;
  url: string;
  client: string;
  summary: string;
  services: string[];
};

export const projects: Project[] = [
  {
    name: "Woody Ford",
    url: "https://woodyford.me",
    client: "Personal brand",
    summary: "A fast, mobile-first personal site with a clean look and simple contact path.",
    services: ["Websites"],
  },
];

export const faqs = [
  {
    q: "I don't know anything about AI. Is that okay?",
    a: "Totally. Most folks we work with are brand new to it. We explain things in plain English and start small.",
  },
  {
    q: "Are you really local?",
    a: "Yep — we're based in Durant, OK. Happy to meet in person around Texoma, or jump on a call from anywhere.",
  },
  {
    q: "How much does it cost to get started?",
    a: "The first 30-minute chat is free. After that you get a written quote before any work begins — no surprises.",
  },
  {
    q: "Do I own what you build?",
    a: "Yes. Your accounts, your data, your code. No lock-in.",
  },
  {
    q: "How fast can we start?",
    a: "Usually within a week. Smaller setups can be running in a few days.",
  },
];

export const interests = [
  "Not sure yet — help me figure it out",
  ...solutions.map((s) => s.name),
  ...services.map((s) => s.title),
];
