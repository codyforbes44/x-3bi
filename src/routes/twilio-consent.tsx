import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/site/legal-page";

export const Route = createFileRoute("/twilio-consent")({
  component: ConsentPage,
  head: () => ({
    meta: [
      { title: "Messaging & Voice Consent | Ʒʙɪ (3BI)" },
      {
        name: "description",
        content:
          "3BI consent, disclosure, recording, and opt-out policy for Twilio-powered voice and messaging deployments.",
      },
      { property: "og:title", content: "Messaging & Voice Consent | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content: "Consent, disclosure, recording, and opt-out terms for 3BI voice and messaging.",
      },
      { property: "og:url", content: "https://3bi.io/twilio-consent" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://3bi.io/og-twilio-consent.jpg" },
      { name: "twitter:image", content: "https://3bi.io/og-twilio-consent.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/twilio-consent" }],
  }),
});

function ConsentPage() {
  return (
    <LegalPage title={<h1 className={legalTitle}>Messaging &amp; Voice Consent</h1>} updated="Effective September 2026">
      <h2>Scope</h2>
      <p>
        This policy applies to voice calls and SMS messages placed or received through
        Twilio infrastructure that 3BI provisions, configures, or operates — for 3BI
        itself and for systems delivered to clients.
      </p>

      <h2>Consent</h2>
      <p>
        Outbound calls and messages are placed only to recipients who have provided
        prior express consent, or where an established business relationship permits
        contact under applicable law. Consent records are retained by the party
        operating the deployment.
      </p>

      <h2>Automated voice disclosure</h2>
      <p>
        Where an automated or AI voice agent handles a call, the caller is informed that
        they are speaking with an automated assistant and may request a human at any
        point during the conversation.
      </p>

      <h2>Recording and transcripts</h2>
      <p>
        Calls may be recorded and transcribed for quality, training, and record-keeping.
        Notice is provided at the start of the call where required, and recordings are
        stored encrypted with access restricted to authorized personnel.
      </p>

      <h2>Opt-out</h2>
      <p>
        Reply STOP to any SMS to opt out of further messages; reply HELP for assistance.
        To opt out of calls, tell the agent to remove you or email{" "}
        <a href="mailto:support@3bi.io">support@3bi.io</a>. Opt-outs are honored
        promptly and applied across the relevant deployment.
      </p>

      <h2>Rates and frequency</h2>
      <p>
        Message and data rates may apply. Message frequency varies by program and is
        disclosed at the point of sign-up.
      </p>

      <h2>Contact</h2>
      <p>
        Ʒʙɪ (3BI) · <a href="mailto:support@3bi.io">support@3bi.io</a> ·{" "}
        <a href="tel:+15802384777">580-238-4777</a>
      </p>
    </LegalPage>
  );
}
