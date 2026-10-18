# Prompt: update the 6 Solutions for the 3BI brand

Copy-paste prompt (approve to have it applied to the site now):

```text
Update the 6 Solutions (BookMe, Browser, Office, OS, PlanIt, Voice) so they read as one connected 3BI product family from Durant, OK's local AI team. Keep the casual, plain-English tone for AI newcomers, dark bg + cyan accent, and keep each product as an external link to its own subdomain (bookme/browser/office/os/planit/voice.3bi.io). No invented stats, customers, prices, or features we can't back up.

For each solution provide:
1. Name + one-line promise (under 12 words, outcome-first).
2. "Great for" line naming real local customer types (salons, contractors, clinics, shops, nonprofits, offices).
3. Three plain-English "what it does" bullets.
4. "Works with" line showing how it pairs with another 3BI solution.
5. A related 3BI service (AI Setup & Training, Websites, Custom Apps, Automation, Security Checkups, Social) for "we'll set it up for you".
6. Primary CTA "Try {Name}" (external) + secondary "Get help setting it up" (/get-started, pre-selecting that solution).

Positioning:
- BookMe: online booking that ends phone tag. Pairs with Voice.
- Browser: AI research helper that gets answers faster. Pairs with Office.
- Office: AI for emails, documents and paperwork. Pairs with PlanIt.
- OS: one home base for your tools and AI helpers; the hub tying the others together.
- PlanIt: plans and to-dos that actually get followed. Pairs with Office.
- Voice: 24/7 AI receptionist that answers, books and takes messages. Pairs with BookMe.

Site changes:
- Solutions page: intro framing them as a family, a "Start here" badge on the best first pick for newcomers (BookMe or Voice), and a short "Which one is right for me?" block that links to the home helper.
- Same data drives the nav dropdowns, home strip, home helper suggestions, and footer, so nothing drifts.
- Add a "Solution" choice to the Get started wizard, pre-filled from ?solution=slug, and include it in the lead email.
- Unique SEO title/description for /solutions mentioning Durant, OK.
- Mobile first: full-width cards, 44px tap targets, CTAs stacked on phones.
```

## Technical details
- Extend the `Solution` type in `src/lib/solutions.ts` with `bullets`, `pairsWith`, `service`, `starter` fields; render in solutions page, header, home and helper.
- `get-started` reads a `solution` search param; lead schema in `src/lib/lead.ts` gets an optional `solution` field.
