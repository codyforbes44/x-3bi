import { CredentialBadge } from "@/components/site/credential-badge";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, HeartHandshake, KeyRound, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { solutions, osLifestyle } from "@/lib/solutions";
import { SolutionImage } from "@/components/site/solution-image";
import { BrowserCreateDemo } from "@/components/site/browser-create-demo";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { seo } from "@/lib/seo";
import { CtaBand } from "@/components/site/lead-bits";
import { StartHelper } from "@/components/site/start-helper";
import { ProjectAdvisor } from "@/components/site/project-advisor";
import { FaqList, faqJsonLd, type Faq } from "@/components/site/faq";

const faqs: Faq[] = [
  { q: "I know nothing about AI. Is that okay?", a: "Totally. Most folks we work with are brand new. We explain everything in plain English and start with small, useful wins." },
  { q: "Do I have to be in Durant?", a: "Nope. We love meeting in person around Durant and Texoma, but we work with people anywhere over video and phone." },
  { q: "What does the first chat cost?", a: "Nothing. The first 30-minute chat is free, and you'll leave with honest advice even if you don't hire us." },
  { q: "Will AI replace my staff?", a: "That's not our goal. We use AI to take repetitive work off your team's plate so they can focus on customers." },
  { q: "Who owns what you build?", a: "You do — the accounts, the website, the code, and the data." },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    ...seo({
      title: "Ʒʙɪ (3BI) | Your Local AI Team in Durant, OK",
      description: "3BI helps Durant and Texoma businesses figure out AI: setup and training, websites, apps, automation, plus ready-to-use AI tools. Call 580-238-4777.",
      path: "/",
      image: { path: "/og-home.jpg", alt: "3BI — Your local AI team in Durant, OK. 3bi.io · 580-238-4777" },
    }),
    scripts: [faqJsonLd(faqs)],
  }),
});

const why = [
  { icon: MapPin, title: "Local & reachable", body: "We're right here in Durant. Call, text, or grab coffee — you'll talk to a real person." },
  { icon: Smile, title: "No jargon", body: "We explain things like a friend would. You'll understand what you're getting and why." },
  { icon: KeyRound, title: "You own it", body: "Your accounts, your data, your code. No lock-in, no mystery boxes." },
];

function Index() {
  const featured = projects[0];
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="grid-bg-animated pointer-events-none absolute inset-0 opacity-80" />
        <div aria-hidden="true" className="grid-sweep pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 26%, transparent), transparent 65%)" }} />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-28">
          <p className="eyebrow">Durant, OK · Local AI resources</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-bold md:text-6xl">
            Your <span className="text-gradient">local AI team</span> — here to make it simple.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Curious about AI but not sure where to start? We help businesses around Durant and beyond set it up, learn it, and actually get time back. Friendly help, real tools, no hype.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><Link to="/get-started">Get started free <ArrowRight className="size-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/solutions">See our AI tools</Link></Button>
          </div>
          <div className="mt-6"><CredentialBadge /></div>
          <p className="mt-4 text-sm text-muted-foreground">
            Rather talk? Call or text <a href={PHONE_TEL} className="text-foreground underline underline-offset-4">{PHONE_DISPLAY}</a>
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3">
          {why.map((t) => (
            <div key={t.title} className="bg-background p-6 md:p-7">
              <t.icon className="size-5 text-primary" />
              <h2 className="mt-3 text-base font-semibold">{t.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="eyebrow">Solutions</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Ready-to-use AI tools</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Made by 3BI. Pick one, try it, and we'll help you set it up.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <a key={s.slug} href={s.url} target="_blank" rel="noopener" className="panel group flex flex-col overflow-hidden p-3 transition-colors hover:border-primary/60">
              <SolutionImage s={s} />
              <h3 className="mt-3 px-2 flex items-center gap-1 text-lg font-semibold">{s.name} <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></h3>
              <p className="mt-1.5 px-2 pb-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
            </a>
          ))}
          <Link to="/solutions" className={`panel flex flex-col justify-center p-5 text-primary transition-colors hover:border-primary/60 ${solutions.length % 2 === 0 ? "sm:col-span-2" : ""} ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][solutions.length % 3]}`}>
            <span className="text-lg font-semibold">Compare all {solutions.length} tools →</span>
            <span className="mt-1.5 text-sm text-muted-foreground">See who each one is for and how they work together.</span>
          </Link>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow">Browser · Create mode</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Type one sentence. Get a whole website.</h2>
            <p className="mt-3 text-muted-foreground">Flip Browser's address bar to Create, say what you want, and watch it build a full, good-looking site right in the tab — in about 30 seconds.</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-3">
              {[["1", "Flip to Create"], ["2", "Describe it"], ["3", "Watch it build"]].map(([n, t]) => (
                <li key={n} className="panel p-3 text-sm"><span className="font-mono text-xs text-primary">0{n}</span><p className="mt-1 font-medium">{t}</p></li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg"><a href="https://browser.3bi.io" target="_blank" rel="noopener">Try it in Browser <ArrowUpRight className="size-4" /></a></Button>
              <Button asChild size="lg" variant="outline"><Link to="/services/$slug" params={{ slug: "websites" }}>Want us to finish it for you?</Link></Button>
            </div>
          </div>
          <BrowserCreateDemo />
        </div>
      </section>

      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-2 md:py-20">
          <img src={osLifestyle} alt="3BI OS on a living room TV and a phone, showing mail, calendar, files, video calls and maps" width={1280} height={800} loading="lazy" decoding="async" className="w-full rounded-xl border border-primary/20" />
          <div>
            <p className="eyebrow">3BI OS</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">One screen for everything</h2>
            <p className="mt-3 text-muted-foreground">Mail, calendar, files, video calls and maps together — on your TV, computer, or phone. Less app-hopping, more getting things done.</p>
            <Button asChild size="lg" variant="outline" className="mt-6"><a href="https://os.3bi.io" target="_blank" rel="noopener">See OS <ArrowUpRight className="size-4" /></a></Button>
          </div>
        </div>
      </section>

      <section id="helper" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:py-20">
          <div>
            <p className="eyebrow">Not sure where to start?</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Answer 3 quick questions</h2>
            <p className="mt-3 text-muted-foreground">We'll point you to the tool or service that fits. Takes about 20 seconds.</p>
          </div>
          <StartHelper />
        </div>
      </section>

      <section id="advisor" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:py-20">
          <div>
            <p className="eyebrow">AI project advisor</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Tell us what you need, in your own words</h2>
            <p className="mt-3 text-muted-foreground">Describe your business or the problem you're trying to fix. Our AI suggests the 3BI services and tools that fit, plus a simple next step.</p>
          </div>
          <ProjectAdvisor />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="eyebrow">Services</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Want a hand? We do that too.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="panel group p-5 transition-colors hover:border-primary/60">
              <s.icon className="size-5 text-primary" />
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.short}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs text-primary">Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/20">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Getting started is easy</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              ["01", "Free chat", "30 minutes about what's eating your time. No sales pitch."],
              ["02", "Simple plan", "A short written plan with a clear price. No surprises."],
              ["03", "We set it up", "We build or configure it, and you see progress every week."],
              ["04", "You're ready", "Training, cheat sheets, and we're a call away after."],
            ].map(([n, t, b]) => (
              <li key={n}>
                <span className="font-mono text-xs text-primary">{n}</span>
                <h3 className="mt-2 text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {featured ? (
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow">Recent work</p>
          <div className="mt-4 panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center md:p-8">
            <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-surface font-display text-xl font-bold text-primary">{featured.initials}</span>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{featured.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{featured.summary}</p>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="outline"><a href={featured.url} target="_blank" rel="noopener">Visit site <ArrowUpRight className="size-4" /></a></Button>
              <Button asChild variant="ghost"><Link to="/projects">All projects</Link></Button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-5 pb-6">
        <div className="flex items-center gap-2"><HeartHandshake className="size-5 text-primary" /><p className="eyebrow">Questions we hear a lot</p></div>
        <div className="mt-5"><FaqList items={faqs} /></div>
      </section>

      <CtaBand />
    </>
  );
}
