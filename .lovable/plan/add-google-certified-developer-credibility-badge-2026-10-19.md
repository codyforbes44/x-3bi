# Add "Google Certified Developer" credibility badge

Show that 3BI's work is backed by a Google-certified developer, without naming anyone. Each badge links to the Google Developer profile.

## Where it appears
1. **Home page, under the hero buttons:** a small badge that reads "Built by a Google Certified Developer" and links to the profile.
2. **About page:** a short "Credentials" line in the local story, with the same badge and link.
3. **Footer:** a small "Google Certified Developer" link next to the contact details, so it shows on every page.
4. **Get started (final "what happens next" screen):** a quiet line that says "Your project is handled by a Google Certified Developer."

## Rules
- No personal name anywhere. Wording stays "a Google Certified Developer" / "our lead developer".
- Links open in a new tab and use the address you gave.
- No Google logo artwork. We use a simple badge icon in the site's cyan style, to stay within Google's brand rules.
- The tone stays casual and there are no made-up stats.

## Link to confirm
The address you sent is **g.dev/cofyforbes**. If you meant **g.dev/codyforbes**, tell me and I'll use that one. Otherwise I'll use it exactly as written.

## Technical details
- Add `CREDENTIAL = { label: "Google Certified Developer", url: "https://g.dev/cofyforbes" }` to `src/lib/contact.ts`.
- New `src/components/site/credential-badge.tsx` (BadgeCheck icon, `panel`/primary tokens, `rel="noopener"`), used in `index.tsx`, `about.tsx`, `site-footer.tsx`, and the get-started done step.
- Add `hasCredential` (EducationalOccupationalCredential, name only, no person) to the ProfessionalService JSON-LD in `__root.tsx`.
