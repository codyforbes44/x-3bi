import { CredentialBadge } from "@/components/site/credential-badge";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { seo } from "@/lib/seo";
import { SERVICE_AREA } from "@/lib/contact";
import { CtaBand, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    seo({
      title: "About 3BI — Local AI Help from Durant, OK",
      description: "3BI is a Durant, Oklahoma company helping local businesses and folks everywhere use AI in practical, friendly ways.",
      path: "/about",
    }),
});

const principles = [
  ["Start small", "One useful win beats a giant project that never ships."],
  ["Plain English", "If we can't explain it simply, we haven't done our job."],
  ["You're in charge", "AI helpers ask before doing anything important."],
  ["You own it", "Your accounts, data, and code stay yours."],
  ["Safe by default", "Strong passwords, careful access, and private data kept private."],
  ["Stick around", "We're local. If something breaks, we pick up the phone."],
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={<h1 className={heroTitle}>About 3BI: AI help from your neighbors in Durant.</h1>}>
        3BI started with a simple idea: AI is powerful, but most people don't have time to figure it out alone. So we do the figuring — then set it up and show you how it works.
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">What we do</h2>
          <p className="mt-3 text-muted-foreground">
            We build our own AI tools (like BookMe, Office, and Voice), and we offer hands-on services — training, websites, custom apps, automation, and security checkups. Big or small, we'll help you get real value out of it.
          </p>
        </div>
        <div className="panel p-6">
          <div className="flex items-center gap-2"><MapPin className="size-5 text-primary" /><h2 className="text-lg font-semibold">Where we work</h2></div>
          <p className="mt-3 text-sm text-muted-foreground">Based in Durant, OK. Happy to meet in person around {SERVICE_AREA.slice(0, -1).join(", ")} — or work with you {SERVICE_AREA[SERVICE_AREA.length - 1]}.</p>
          <h2 className="mt-5 text-lg font-semibold">Credentials</h2>
          <p className="mt-2 text-sm text-muted-foreground">Our lead developer is a Google Certified Developer.</p>
          <div className="mt-3"><CredentialBadge text="Google Certified Developer" /></div>
        </div>
      </section>
      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-bold">How we work</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(([t, b]) => (
              <div key={t}><h3 className="text-base font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{b}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Come say hi." body="Call, text, or book a free chat. We'd love to hear what you're working on." />
    </>
  );
}
