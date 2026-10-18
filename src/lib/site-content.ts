import {
  PhoneCall,
  Globe,
  Boxes,
  Workflow,
  ShieldCheck,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  deliverables: string[];
  cta: string;
  to: string;
};

export const services: Service[] = [
  {
    slug: "voice-ai",
    title: "Voice AI",
    icon: PhoneCall,
    summary:
      "Neural-voice agents on Twilio carrier infrastructure that answer, qualify, route, and log every call.",
    deliverables: [
      "Twilio number provisioning & call routing",
      "Neural voice persona + scripted guardrails",
      "Live transfer, voicemail, after-hours handling",
      "Transcripts, recordings, and CRM handoff",
    ],
    cta: "Explore Voice AI",
    to: "/voice-ai",
  },
  {
    slug: "web",
    title: "Website Development",
    icon: Globe,
    summary:
      "Fast, accessible, SEO-sound sites built on modern React tooling — no page-builder bloat.",
    deliverables: [
      "Design system + component library",
      "Server-rendered performance & Core Web Vitals",
      "Structured SEO metadata and analytics",
      "CMS or static content workflow",
    ],
    cta: "Start a build",
    to: "/contact",
  },
  {
    slug: "apps",
    title: "Custom Applications",
    icon: Boxes,
    summary:
      "Internal tools, portals, and data products engineered around your actual operating model.",
    deliverables: [
      "Schema design and role-based access",
      "Auth, billing, and third-party integrations",
      "Dashboards and operational reporting",
      "Deployment pipeline and handover docs",
    ],
    cta: "Scope an app",
    to: "/contact",
  },
  {
    slug: "automation",
    title: "Workflow & Agentic Automation",
    icon: Workflow,
    summary:
      "Cognitive automation that removes the repetitive layer of your business without removing control.",
    deliverables: [
      "Process mapping and automation audit",
      "Agent orchestration with human approval gates",
      "Data sync across your existing stack",
      "Run logs, retries, and failure alerting",
    ],
    cta: "Automate a process",
    to: "/contact",
  },
  {
    slug: "security",
    title: "Security Inspections",
    icon: ShieldCheck,
    summary:
      "Practical review of your surface area: access, secrets, dependencies, and exposure.",
    deliverables: [
      "External surface & configuration review",
      "Secret handling and key rotation posture",
      "Dependency and supply-chain scan",
      "Prioritized remediation plan",
    ],
    cta: "Request an inspection",
    to: "/contact",
  },
  {
    slug: "social",
    title: "Social Marketing",
    icon: Megaphone,
    summary:
      "Technical brands deserve better than filler content. Strategy, production, and cadence.",
    deliverables: [
      "Positioning and content pillars",
      "Short-form and written production",
      "Publishing calendar and scheduling",
      "Performance reporting each cycle",
    ],
    cta: "Talk content",
    to: "/contact",
  },
];

export const interests = [
  "Voice AI",
  "Website development",
  "Custom application",
  "Workflow / agentic automation",
  "Security inspection",
  "Social marketing",
  "Something else",
];
