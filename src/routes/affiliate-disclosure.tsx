import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/site/legal-page";
import { AMAZON_ASSOCIATES_DISCLOSURE, AMAZON_ASSOCIATES_ENABLED } from "@/lib/affiliate-note";

const URL = "https://3bi.io/affiliate-disclosure";
const TITLE = "Affiliate Disclosure | Ʒʙɪ (3BI)";
const DESC = "How 3BI earns from links on its Cool Tech page, why our picks stay independent, and how our product links work.";

export const Route = createFileRoute("/affiliate-disclosure")({
  component: AffiliateDisclosurePage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
});

function AffiliateDisclosurePage() {
  return (
    <LegalPage title={<h1 className={legalTitle}>Affiliate Disclosure</h1>} updated="Effective October 2026">
      <h2>The short version</h2>
      <p>
        Some product links on our <Link to="/cool-tech">Cool Tech</Link> page are affiliate links. If you buy
        something after clicking one, 3BI may earn a commission. It costs you nothing extra — the price is the same
        either way.
      </p>

      {/* Amazon Associates: renders only once the account is live — flip AMAZON_ASSOCIATES_ENABLED in src/lib/affiliate-note.ts. */}
      {AMAZON_ASSOCIATES_ENABLED ? (
        <>
          <h2>Amazon Associates</h2>
          <p>{AMAZON_ASSOCIATES_DISCLOSURE}</p>
        </>
      ) : null}

      <h2>Our recommendations are independent</h2>
      <p>
        We only list things we'd genuinely point a friend at. Whether a company pays commissions never decides what
        goes on the page, where it sits, or what we say about it. Nobody pays us to be listed. Some products may be
        provided to us free by the maker for review; we say so when that's the case, and it never guarantees a
        listing or a positive write-up.
      </p>

      <h2>How the links work</h2>
      <p>
        Product buttons go through a short 3bi.io link (like 3bi.io/go/product-name) so we can count clicks, then
        send you to the maker's or seller's site. We don't set cookies or store personal details for this. Details
        are in our <Link to="/privacy">Privacy Policy</Link>; what we do and don't promise about third-party products
        is in our <Link to="/terms">Terms</Link>.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <a href="mailto:support@3bi.io">support@3bi.io</a> or call{" "}
        <a href="tel:+15802178444">580-217-8444</a>.
      </p>
    </LegalPage>
  );
}
