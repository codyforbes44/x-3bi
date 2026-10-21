import { CalendarCheck, Globe2, Briefcase, Cpu, ListChecks, PhoneCall, Smartphone, Trophy, type LucideIcon } from "lucide-react";
import linkdenImg from "@/assets/solutions/linkden.jpg.asset.json";

import bookmeImg from "@/assets/solutions/bookme.jpg.asset.json";
import browserImg from "@/assets/solutions/browser.jpg.asset.json";
import officeImg from "@/assets/solutions/office.jpg.asset.json";
import osImg from "@/assets/solutions/os.jpg.asset.json";
import planitImg from "@/assets/solutions/planit.jpg.asset.json";
import sixvoxImg from "@/assets/solutions/sixvox.jpg.asset.json";
import voiceImg from "@/assets/solutions/voice.jpg.asset.json";
import osLifestyleImg from "@/assets/solutions/os-lifestyle.jpg.asset.json";

export const osLifestyle = osLifestyleImg.url;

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
  highlight?: string;
  image?: string;
  imageAlt?: string;
};

const solutionList: Solution[] = [
  {
    slug: "bookme",
    name: "BookMe",
    url: "https://bookme.bet",
    image: bookmeImg.url,
    imageAlt: "BookMe: booking automation for professionals, with a calendar and a time marked Booked",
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
    image: browserImg.url,
    imageAlt: "Browser by 3BI: the AI-first browser that thinks with you, over a glowing browser window",
    icon: Globe2,
    tagline: "Search the web, or build a website from one sentence.",
    forWho: "Shops, offices, and nonprofits doing lots of online research.",
    bullets: ["Create mode: type one sentence, get a whole website in about 30 seconds", "Ask a question in plain English", "Get short summaries of long pages"],
    pairsWith: "office",
    pairNote: "Send what you find straight into Office to write it up.",
    service: "websites",
    highlight: "Unique: builds a website from one prompt",
  },
  {
    slug: "office",
    name: "Office",
    url: "https://office.3bi.io",
    image: officeImg.url,
    imageAlt: "3BI Mail inbox on a phone with an AI summary of new emails",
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
    image: osImg.url,
    imageAlt: "3BI OS home screen showing the time and app tiles",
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
    image: planitImg.url,
    imageAlt: "PlanIt card listing what is due now and coming up this week",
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
    image: voiceImg.url,
    imageAlt: "Voice by 3BI: Talk to AI, or build with it, over a glowing sound wave",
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
    image: sixvoxImg.url,
    imageAlt: "SixVox phone screen showing a call answered by AI and booked for 9am",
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
  {
    slug: "linkden",
    name: "LinkDen",
    url: "https://linkden.me",
    image: linkdenImg.url,
    imageAlt: "LinkDen.me: the safe link page for student-athletes",
    icon: Trophy,
    tagline: "A safe link page for student-athletes, free.",
    forWho: "Student-athletes, sports parents, coaches, and school teams.",
    bullets: ["One page for highlights, stats, and links", "Parent consent and US-only access keep it safe", "Private contact form for coaches, plus visitor stats"],
    pairsWith: "",
    pairNote: "",
    service: "social",
    priceNote: "Free",
  },
];

// Keep the tool list alphabetical everywhere it renders (home, solutions, footer, forms).
export const solutions: Solution[] = [...solutionList].sort((a, b) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
);

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
