import { GraduationCap, Globe, Boxes, Workflow, ShieldCheck, Megaphone, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  summary: string;
  forWho: string[];
  deliverables: string[];
  steps: string[];
  related: string[]; // solution slugs
  price: string;
  unit: string;
};

export const services: Service[] = [
  {
    slug: "ai-setup",
    price: "$95",
    unit: "per hour",
    title: "AI Setup & Training",
    icon: GraduationCap,
    short: "Brand new to AI? We'll get you set up and comfortable.",
    summary:
      "We sit down with you (in person around Durant or online), figure out where AI can actually save you time, set up the right tools, and teach your team how to use them. No jargon.",
    forWho: ["Owners curious about AI but not sure where to start", "Teams who tried ChatGPT and want more out of it", "Anyone who wants a patient, local helper"],
    deliverables: ["A plain-English \"where AI helps you\" review", "Tools set up on your accounts", "Hands-on training for you and your team", "Cheat sheets you can keep"],
    steps: ["Free 30-minute chat", "We look at how you work today", "Set up + training session", "Follow-up check-in"],
    related: ["office", "browser", "os"],
  },
  {
    slug: "websites",
    price: "Starting at $1,250",
    unit: "per project",
    title: "Websites",
    icon: Globe,
    short: "Fast, good-looking sites that bring in customers.",
    summary:
      "A website that loads fast, looks great on phones, shows up on Google, and makes it easy for people to call or book you.",
    forWho: ["Local businesses with no site (or an old one)", "Anyone who wants more calls from Google", "Personal brands and creators"],
    deliverables: ["Custom design that fits your brand", "Mobile-first and fast", "Google-friendly setup (SEO basics)", "Easy ways to call, text, or book"],
    steps: ["Chat about your goals", "Design preview", "Build + your feedback", "Launch and hand over the keys"],
    related: ["bookme"],
  },
  {
    slug: "custom-apps",
    price: "$95",
    unit: "per hour",
    title: "Custom Apps",
    icon: Boxes,
    short: "Software built around how your business really works.",
    summary:
      "Customer portals, internal tools, dashboards — when off-the-shelf apps don't fit, we build one that does. You own it.",
    forWho: ["Businesses stuck in spreadsheets", "Teams who need a customer portal", "Anyone with an idea for an app"],
    deliverables: ["Logins and the right access for each person", "Connections to the tools you already use", "Dashboards and reports", "Full handover: code, accounts, docs"],
    steps: ["Talk through the idea", "Written plan + price", "Build in small, visible steps", "Launch and training"],
    related: ["os", "planit"],
  },
  {
    slug: "automation",
    price: "$95",
    unit: "per hour",
    title: "Automation & AI Helpers",
    icon: Workflow,
    short: "Let AI handle the repetitive stuff — you stay in control.",
    summary:
      "We hook your tools together and add AI helpers that handle copy-paste work, follow-ups, and data entry. Anything important still waits for your OK.",
    forWho: ["Teams doing the same task 50 times a week", "Owners who want follow-ups to stop slipping", "Anyone tired of re-typing data"],
    deliverables: ["Map of what can be automated", "AI helpers with approval steps", "Your apps talking to each other", "Alerts if anything goes wrong"],
    steps: ["Walk us through the busywork", "We pick the quick wins", "Build and test", "Watch it run, tweak as needed"],
    related: ["office", "planit", "voice"],
  },
  {
    slug: "security",
    price: "From $500",
    unit: "per checkup",
    title: "Security Checkups",
    icon: ShieldCheck,
    short: "Find the holes before someone else does.",
    summary:
      "A practical look at your passwords, accounts, website, and software — then a simple to-do list ranked by what matters most.",
    forWho: ["Small businesses without an IT person", "Anyone who's had a scare", "Teams adding AI who want to do it safely"],
    deliverables: ["Review of accounts, logins, and access", "Website and software check", "Safe AI-use guidelines", "A ranked, plain-English fix list"],
    steps: ["Quick intake call", "We run the checkup", "Walk-through of findings", "Optional help fixing things"],
    related: ["os"],
  },
  {
    slug: "social",
    price: "Starting at $500",
    unit: "per month",
    title: "Social Marketing",
    icon: Megaphone,
    short: "Show up online consistently — without it eating your week.",
    summary:
      "We plan, create, and schedule posts (with a little help from AI), so your business stays visible and you can focus on the work.",
    forWho: ["Businesses that post once a year", "Owners who know they should be on social", "Brands ready to grow locally"],
    deliverables: ["A simple content plan", "Posts, short videos, and captions", "Scheduling done for you", "Monthly results in plain English"],
    steps: ["Chat about your audience", "Content plan", "We create + schedule", "Monthly review"],
    related: ["planit", "browser"],
  },
];

export const interestOptions = [
  ...services.map((s) => s.title),
  "A 3BI solution (BookMe, Voice, etc.)",
  "Not sure yet",
];

export const priceOf = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return { price: s.price, unit: s.unit };
};
