import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/site/legal-page";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Ʒʙɪ (3BI)" },
      {
        name: "description",
        content:
          "How 3BI collects, uses, protects, and retains information submitted through 3bi.io and our delivered systems.",
      },
      { property: "og:title", content: "Privacy Policy | Ʒʙɪ (3BI)" },
      {
        property: "og:description",
        content: "3BI privacy practices for site visitors and clients.",
      },
      { property: "og:url", content: "https://3bi.io/privacy" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://3bi.io/og-privacy.jpg" },
      { name: "twitter:image", content: "https://3bi.io/og-privacy.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://3bi.io/privacy" }],
  }),
});

function PrivacyPage() {
  return (
    <LegalPage title={<h1 className={legalTitle}>Privacy Policy</h1>} updated="Effective September 2026">
      <h2>Information we collect</h2>
      <p>
        We collect the information you submit directly — name, email, company, area of
        interest, and message content — plus standard server logs such as IP address,
        user agent, and request time. When you click a product link on our Resources page, we
        count the click (which product, when, and which page it came from) — no cookies and no
        personal details.
      </p>

      <h2>How we use it</h2>
      <p>
        Submitted information is used solely to respond to your inquiry, deliver
        contracted services, and maintain the security and reliability of our systems.
        We do not sell personal information, and we do not use inquiry data for
        unrelated advertising.
      </p>

      <h2>Client data in delivered systems</h2>
      <p>
        Where 3BI builds or operates systems on your behalf, that data belongs to you.
        It is processed under the terms of your engagement agreement, stored in
        infrastructure you own or that is designated in writing, and handled under
        least-privilege access controls.
      </p>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit and at rest where the underlying platform supports
        it. Credentials and API keys are held in managed secret stores, never in source
        code, and access is limited to personnel who require it for delivery.
      </p>

      <h2>Retention</h2>
      <p>
        Inquiry records are retained while a relationship is active and for a reasonable
        period afterward for legal and accounting purposes. You may request deletion at
        any time.
      </p>

      <h2>Your choices</h2>
      <p>
        Write to <a href="mailto:support@3bi.io">support@3bi.io</a> to access, correct,
        or delete information we hold about you, or to ask how a specific system
        processes data.
      </p>

      <h2>Affiliate links and click counting</h2>
      <p>
        Product buttons on our <a href="/resources">Resources</a> page go through a short 3bi.io link
        (for example 3bi.io/go/product-name) before sending you to the maker's site. When you click,
        we record only which product was clicked, the time, and which of our pages the click came from.
        We don't set cookies for this, and we don't store your name, IP address, or other personal details
        with the click. Once you land on a partner's site (including Amazon), their own privacy policy and
        cookies apply. See our <a href="/affiliate-disclosure">affiliate disclosure</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Ʒʙɪ (3BI) · <a href="mailto:support@3bi.io">support@3bi.io</a> ·{" "}
        <a href="tel:+15802384777">580-238-4777</a>
      </p>
    </LegalPage>
  );
}
