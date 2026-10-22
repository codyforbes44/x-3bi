import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/site/legal-page";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service | Ʒʙɪ (3BI)" },
      {
        name: "description",
        content:
          "Terms governing use of 3bi.io and engineering services provided by 3BI, including scope, ownership, payment, and liability.",
      },
      { property: "og:title", content: "Terms of Service | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content: "Terms governing use of 3bi.io and 3BI engineering services.",
      },
      { property: "og:url", content: "https://3bi.io/terms" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://3bi.io/og-terms.jpg" },
      { name: "twitter:image", content: "https://3bi.io/og-terms.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/terms" }],
  }),
});

function TermsPage() {
  return (
    <LegalPage title={<h1 className={legalTitle}>Terms of Service</h1>} updated="Effective September 2026">
      <h2>Use of this site</h2>
      <p>
        This site is provided for informational purposes. Content, pricing ranges, and
        capability descriptions may change without notice and do not constitute a
        binding offer.
      </p>

      <h2>Engagements</h2>
      <p>
        Services are governed by a signed statement of work that defines scope,
        milestones, acceptance criteria, and fees. Where these terms conflict with a
        signed agreement, the signed agreement controls.
      </p>

      <h2>Ownership</h2>
      <p>
        On full payment, the client owns the deliverables produced for their engagement,
        including source code and configuration. 3BI retains rights to pre-existing
        tools, libraries, and general know-how used to produce them.
      </p>

      <h2>Client responsibilities</h2>
      <p>
        Clients provide timely access, decisions, and any third-party accounts required
        for delivery, and are responsible for the lawful use of delivered systems,
        including compliance with telecom, messaging, and data protection rules that
        apply to their operations.
      </p>

      <h2>Fees and payment</h2>
      <p>
        Invoices are due on the terms stated in the statement of work. Third-party
        platform, carrier, and cloud usage is billed through at cost unless otherwise
        agreed.
      </p>

      <h2>Warranty and liability</h2>
      <p>
        Work is performed in a professional manner consistent with industry practice.
        Except as stated in a signed agreement, services are provided without further
        warranty, and 3BI&apos;s aggregate liability is limited to the fees paid for the
        engagement giving rise to the claim.
      </p>

      <h2>Affiliate relationships and third-party products</h2>
      <p>
        Some links on 3bi.io, especially on our <a href="/cool-tech">Cool Tech</a> page, are affiliate
        links. 3BI may earn a commission when you buy through them, at no extra cost to you. As an Amazon
        Associate, 3BI earns from qualifying purchases. Products we link to are sold, shipped, and supported by
        their makers or sellers, not by 3BI. We make no warranty about third-party products, their prices,
        availability, or performance, and any purchase is between you and that seller. See our{" "}
        <a href="/affiliate-disclosure">affiliate disclosure</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href="mailto:support@3bi.io">support@3bi.io</a> ·{" "}
        <a href="tel:+15802384777">580-238-4777</a>
      </p>
    </LegalPage>
  );
}
