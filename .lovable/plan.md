# Add LinkDen to Solutions

LinkDen (linkden.me) is a free, safe link page for student-athletes: parent consent, US-only access, private contact forms and visitor stats. Built by a sports parent. (From its own site description.)

## What changes
- New 8th card on the Solutions page:
  - **Promise:** "A safe link page for student-athletes, free."
  - **Great for:** student-athletes, sports parents, coaches and school teams.
  - **What it does:** one page for highlights, stats and links; parent consent and US-only access keep it safe; private contact form so coaches reach out without sharing phone numbers, plus visitor stats.
  - **Works with:** Social Marketing (related service) for teams and programs.
  - **Note:** "Free" badge, taken from the LinkDen site.
  - **Picture:** uses LinkDen's own share image (linkden.me/linkden-og.jpg), uploaded to the image host like the others.
  - Buttons: "Try LinkDen" (opens linkden.me) and "Get help setting it up".
- Heading and search text change from "Seven AI tools" to "Eight tools"; the home "Compare all 7 tools" box becomes "Compare all 8" (and the grid is rechecked so nothing is left orphaned).
- LinkDen also appears in the menu, footer, home tools strip, Get started form, and the AI advisor's list.
- Save linkden.me to the saved list of tool addresses.

## Technical details
- New entry in `src/lib/solutions.ts` (icon `Trophy`, `pairsWith: "sixvox"` omitted → no pair line, `service: "social"`, `priceNote: "Free"`); image via lovable-assets to `src/assets/solutions/linkden.jpg.asset.json`.
- Replace hardcoded "seven"/"7" counts with `solutions.length` where present.
- Verify with Playwright on / and /solutions at phone width.
