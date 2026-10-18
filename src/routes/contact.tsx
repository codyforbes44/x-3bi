import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Phone, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { interests } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Ʒʙɪ — Book a Consult" },
      {
        name: "description",
        content:
          "Talk to 3BI in Durant, OK about AI tools, websites, apps, or automation. Email support@3bi.io or call 580-238-4777.",
      },
      { property: "og:title", content: "Contact | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content: "Say hi to your local AI team in Durant, OK.",
      },
      { property: "og:url", content: "https://3bi.io/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/contact" }],
  }),
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatus("sending");

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setConfirmation(json.message ?? "Request received.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-5xl">
            Let's talk.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Tell us what you&apos;re building or what&apos;s breaking. You&apos;ll get a
            real answer from a real person — usually within a business day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="panel p-7 md:p-9">
            {status === "sent" ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto size-10 text-primary" />
                <h2 className="mt-4 text-2xl font-bold">Message sent</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
                  {confirmation}
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => setStatus("idle")}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required autoComplete="name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" autoComplete="organization" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interest</Label>
                    <select
                      id="interest"
                      name="interest"
                      required
                      defaultValue={interests[0]}
                      className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {interests.map((i) => (
                        <option key={i} value={i} className="bg-background">
                          {i}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required rows={6} />
                </div>

                {error ? (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto"
                >
                  {status === "sending" ? "Sending…" : "Send request"}
                </Button>
                <p className="font-mono text-xs text-muted-foreground">
                  We use your details only to respond to this inquiry.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <div className="panel p-6">
              <h2 className="eyebrow">Direct</h2>
              <a
                href="mailto:support@3bi.io"
                className="mt-4 flex items-center gap-2.5 text-sm transition-colors hover:text-primary"
              >
                <Mail className="size-4 text-primary" /> support@3bi.io
              </a>
              <a
                href="tel:+15802384777"
                className="mt-3 flex items-center gap-2.5 text-sm transition-colors hover:text-primary"
              >
                <Phone className="size-4 text-primary" /> 580-238-4777
              </a>
            </div>
            <div className="panel p-6">
              <h2 className="eyebrow">Response</h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm text-muted-foreground">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                Inquiries are answered within one business day. Consults run 30 minutes
                and end with a written summary of scope and options.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
