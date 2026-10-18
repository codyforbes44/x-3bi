import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, KeyRound, MapPin, MessageCircle, Rocket, ShieldCheck } from "lucide-react";
import { ClosingCta, PageHero, seo } from "@/components/site/blocks";
import { site } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => seo("/about", "About 3BI — Your Local AI Team in Durant, OK | Ʒʙɪ", "3BI is a Durant, Oklahoma AI resources provider founded by Cody Forbes, helping local businesses put AI to work."),
});

const values = [
  { icon: MessageCircle, t: "Plain English", b: "No buzzwords. If we can't explain it simply, we won't sell it." },
  { icon: KeyRound, t: "You own it", b: "Accounts, data, and code stay yours. Leave anytime." },
  { icon: Rocket, t: "Start small", b: "Quick wins first, then grow when it makes sense." },
  { icon: ShieldCheck, t: "Safe by default", b: "Good passwords, backups, and privacy baked in." },
  { icon: HeartHandshake, t: "Stick around", b: "We don't vanish after launch. Call or text anytime." },
  { icon: MapPin, t: "Local first", b: "Rooted in Durant and Texoma, working with folks anywhere." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Your neighbors who happen to be really into AI.">
        3BI was started in Durant, Oklahoma by Cody Forbes with one simple goal: make AI useful (and not scary) for
        regular businesses. We build our own tools, set up the good ones, and teach your team how to use them.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-bold md:text-3xl">How we work</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="panel p-6">
              <v.icon className="size-5 text-primary" />
              <h3 className="mt-3 font-semibold">{v.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.b}</p>
            </div>
          ))}
        </div>
        <div className="panel mt-10 p-6 md:p-8">
          <h2 className="text-xl font-semibold">Where we work</h2>
          <p className="mt-2 text-sm text-muted-foreground">{site.areaServed.join(" · ")}</p>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
