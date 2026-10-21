# Security Assessments page + footer link

## What visitors get
- New footer link "Security assessments" (Company column) to a new page: **Security assessments & vulnerabilities**.
- Page intro in plain English: what these write-ups are, why we publish them, and a button to book a Security Checkup (from $500).
- A list of assessment cards. The first one is **Intel Management Engine (CSME)**, dated Oct 21, 2026, with a severity tag ("High risk"), a short summary, and two actions: "Read the summary" (opens its own page) and "Download PDF".
- Each assessment page shows the content as readable text (summary, how it works, what it does, concerns, ways to reduce risk, our take), plus the PDF download and a "Worried about this? Get a checkup" button.

## Content note
The PDF footer says "Confidential — For Security Review". Since it will be public, the page won't repeat that label, and the PDF will be published as-is unless you want that line removed first.

## Technical details
- `src/lib/assessments.ts`: data list (slug, title, date, severity, summary, sections, pdf). Page and footer render from it.
- PDF uploaded via lovable-assets to `src/assets/assessments/intel-me-csme.pdf.asset.json`.
- Routes: `src/routes/security-assessments.index.tsx` and `security-assessments.$slug.tsx`, each with `seo()` head, own h1, canonical; add to sitemap.
- Footer: add `{ to: "/security-assessments", label: "Security assessments" }`.
- Small test that the first assessment is the Intel ME one.
