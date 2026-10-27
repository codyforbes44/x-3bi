# Change phone number to 580-217-8444

## What changes
- Every place the site shows or uses 580-238-4777 switches to **580-217-8444**: header, footer, sticky phone bar, Call/Text buttons, Contact, Privacy, Terms, Text & Call Consent, Affiliate Disclosure, form error messages, confirmation emails, the AI advisor, and search/Google listing details.
- The home page share picture has the old number printed on it, so I'll remake it with the new number, keeping the same design. I'll also check the Privacy, Terms and Consent share pictures and fix any that show the number.
- I'll save the new number to project memory so it stays consistent from now on.

## Not included
- The Facebook cover and business card files made earlier still show the old number. I can remake them later if you ask.

## Technical details
- `src/lib/contact.ts`: PHONE_DISPLAY, PHONE_TEL, PHONE_SMS set to `+15802178444`.
- Replace hardcoded copies in: twilio-consent, terms, privacy, affiliate-disclosure, index and contact head descriptions, og-home alt, `src/lib/lead.ts`, `api/public/lead.ts`, `api/public/advise.ts`, JSON-LD `telephone` in `__root.tsx`. Use the contact constants where practical.
- Re-render `public/og-home.jpg` (and any other og image that has the number).
- Add a test that fails if `238-4777` shows up anywhere in `src/`.
- Update the Core line in mem://index.md.
