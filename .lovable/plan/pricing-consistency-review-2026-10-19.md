# Pricing consistency review

## What the review found
- The new rates ($95/hr setup, from $1,250 websites, $95/hr apps, from $500 security, from $500/mo social) appear only on the Pricing page. No old prices ($165, $4,500, $1,800, $1,500) remain anywhere.
- **Get started form:** the "Rough budget" choices (Under $1,000 / $1,000–$5,000 / $5,000–$15,000 / $15,000+) date from the old, higher prices. Most new jobs (a few setup hours, a $500 checkup) fall into "Under $1,000", so the form doesn't help you sort leads.
- **Service pages** have a "See pricing" link but don't show their own rate, so visitors have to switch pages to find it.
- **AI advisor** is told never to mention prices, so it can't answer "how much?" even though the prices are public now.
- Pricing numbers are written straight into the Pricing page, unlike all other site content, so a future price change could miss a spot.

## Changes
1. **One price list:** move the five rates into the shared services data so every page reads the same numbers.
2. **Get started budgets:** change to "Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet". Monthly social clients can pick by monthly amount; the note under the question will say "one-time or per month".
3. **Service pages:** show a small price line near the top (for example "$95 per hour" or "Starting at $1,250 per project") next to the "See pricing" button.
4. **AI advisor:** give it the real price list so it can mention a starting price when it's relevant. It still can't make up prices or quote totals.
5. **Pricing page:** reads from the shared list. Nothing changes on screen.
6. **Check:** search for any stray old numbers, then open Get started, Pricing and one service page at phone and desktop sizes.

## Technical details
- Add `price` and `unit` to each entry in `src/lib/services.ts`. `pricing.tsx` maps those entries, and `services.$slug.tsx` renders them.
- Update the `budgets` array in `get-started.tsx`. The lead schema stays as it is, because budget is a free string.
- In `advise.ts`, add the price and unit to the catalog lines and change the rule to "only quote prices exactly as listed".
