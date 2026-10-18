import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MessageSquare, CheckCircle2, Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interestOptions } from "@/lib/services";
import { submitLead } from "@/lib/lead";
import { CITY, EMAIL, PHONE_DISPLAY, PHONE_SMS, PHONE_TEL } from "@/lib/contact";
import { seo } from "@/lib/seo";
import { Honeypot, PageHero, heroTitle } from "@/components/site/lead-bits";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    seo({
      title: "Contact 3BI — Call, Text, or Message Us | Durant, OK",
      description: "Reach 3BI in Durant, OK. Call or text 580-238-4777, email support@3bi.io, or send a quick message. We reply within one business day.",
      path: "/contact",
    }),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatus("sending");
    const f = new FormData(event.currentTarget);
    const r = await submitLead({
      kind: "contact",
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      phone: String(f.get("phone") ?? ""),
      company: String(f.get("company") ?? ""),
      interests: [String(f.get("interest") ?? "")],
      message: String(f.get("message") ?? ""),
      website: String(f.get("website") ?? ""),
      startedAt,
    });
    if (r.ok) setStatus("sent");
    else { setError(r.error ?? "Something went wrong."); setStatus("idle"); }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title={<h1 className={heroTitle}>Contact 3BI: let's talk.</h1>}>
        Quick question or big idea — send it over. A real person replies within one business day (usually sooner). Want the full walkthrough?{" "}
        <Link to="/get-started" className="text-primary underline underline-offset-4">Try our 2-minute get-started form</Link>.
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="panel p-5 md:p-9">
            {status === "sent" ? (
              <div className="py-10 text-center" role="status">
                <CheckCircle2 className="mx-auto size-10 text-primary" />
                <h2 className="mt-4 text-2xl font-bold">Got it — thanks!</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">We sent a confirmation to your inbox and will be in touch within one business day.</p>
                <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>Send another</Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative space-y-5">
                <Honeypot />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="name">Your name</Label><Input id="name" name="name" required autoComplete="name" className="h-11" /></div>
                  <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className="h-11" /></div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="phone">Phone <span className="text-muted-foreground">(optional)</span></Label><Input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className="h-11" /></div>
                  <div className="space-y-2"><Label htmlFor="company">Business <span className="text-muted-foreground">(optional)</span></Label><Input id="company" name="company" autoComplete="organization" className="h-11" /></div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interest">What can we help with?</Label>
                  <select id="interest" name="interest" defaultValue="Not sure yet" className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                    {interestOptions.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div className="space-y-2"><Label htmlFor="message">Message</Label><Textarea id="message" name="message" required rows={5} placeholder="A sentence or two is plenty." /></div>
                {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
                <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">{status === "sending" ? "Sending…" : "Send message"}</Button>
                <p className="text-xs text-muted-foreground">We only use your info to reply. See our <Link to="/privacy" className="underline">privacy policy</Link>.</p>
              </form>
            )}
          </div>
          <aside className="space-y-4">
            <div className="panel p-6">
              <h2 className="eyebrow">Reach us directly</h2>
              <div className="mt-4 grid gap-2">
                <a href={PHONE_TEL} className="flex min-h-11 items-center gap-3 text-sm hover:text-primary"><Phone className="size-4 text-primary" /> Call {PHONE_DISPLAY}</a>
                <a href={PHONE_SMS} className="flex min-h-11 items-center gap-3 text-sm hover:text-primary"><MessageSquare className="size-4 text-primary" /> Text {PHONE_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`} className="flex min-h-11 items-center gap-3 text-sm hover:text-primary"><Mail className="size-4 text-primary" /> {EMAIL}</a>
                <p className="flex min-h-11 items-center gap-3 text-sm text-muted-foreground"><MapPin className="size-4 text-primary" /> {CITY} — in person or remote</p>
              </div>
            </div>
            <div className="panel p-6">
              <h2 className="eyebrow">What happens next</h2>
              <p className="mt-4 flex items-start gap-3 text-sm text-muted-foreground"><Clock className="mt-0.5 size-4 shrink-0 text-primary" /> We reply within one business day to set up a free 30-minute chat. You'll get a short written summary afterward.</p>
              <Button asChild variant="outline" className="mt-5 w-full"><Link to="/get-started">Start the get-started form <ArrowRight className="size-4" /></Link></Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
