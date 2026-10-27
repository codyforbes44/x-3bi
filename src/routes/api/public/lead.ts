import { createFileRoute } from "@tanstack/react-router";
import { leadSchema } from "@/lib/lead";
import { esc, INBOX, sendEmail } from "@/lib/email.server";

const labels: Record<"contact" | "onboarding" | "newsletter" | "helper", string> = {
  contact: "Contact form",
  onboarding: "Get started (onboarding)",
  newsletter: "AI tips signup",
  helper: "Homepage helper",
};

export const Route = createFileRoute("/api/public/lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
        }
        const parsed = leadSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json({ ok: false, error: "Please check your email address and try again." }, { status: 400 });
        }
        const d = parsed.data;

        // Spam traps: filled honeypot or submitted inhumanly fast → pretend success.
        if (d.website || (d.startedAt && Date.now() - d.startedAt < 2000)) {
          return Response.json({ ok: true });
        }

        const rows: [string, string][] = [
          ["Type", labels[d.kind]],
          ["Name", d.name],
          ["Email", d.email],
          ["Phone", d.phone],
          ["Business", d.company],
          ["Interested in", d.interests.join(", ")],
          ["Budget", d.budget],
          ["Timeline", d.timeline],
          ["Best time", d.bestTime],
          ["Prefers", d.contactPref],
          ["Message", d.message],
        ];
        const table = rows
          .filter(([, v]) => v)
          .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
          .join("");

        try {
          await sendEmail({
            to: INBOX,
            replyTo: d.email,
            subject: `New ${labels[d.kind]}: ${d.name || d.email}`,
            html: `<div style="font-family:system-ui,sans-serif;font-size:14px"><h2 style="margin:0 0 12px">New website lead</h2><table>${table}</table></div>`,
          });
        } catch {
          return Response.json(
            { ok: false, error: "We couldn't send that just now. Please call 580-217-8444 or email support@3bi.io." },
            { status: 502 },
          );
        }

        // Friendly confirmation to the visitor (best effort).
        if (d.kind !== "helper" || d.email) {
          const first = d.name ? esc(d.name.split(" ")[0] ?? "there") : "there";
          const body =
            d.kind === "newsletter"
              ? "You're on the list! We'll send practical, no-hype AI tips now and then. Unsubscribe anytime by replying."
              : "Thanks for reaching out to 3BI. We got your note and a real person will get back to you within one business day — usually sooner.";
          await sendEmail({
            to: d.email,
            replyTo: INBOX,
            subject: d.kind === "newsletter" ? "You're in — AI tips from 3BI" : "We got your message — 3BI",
            html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6"><p>Hi ${first},</p><p>${body}</p><p>Need us sooner? Call or text <a href="tel:+15802178444">580-217-8444</a>.</p><p>— The 3BI team, Durant, OK<br><a href="https://3bi.io">3bi.io</a></p></div>`,
          }).catch(() => undefined);
        }

        return Response.json({ ok: true });
      },
    },
  },
});
