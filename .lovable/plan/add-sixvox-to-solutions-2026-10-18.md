# Add SixVox to Solutions

SixVox (sixvox.3bi.io) is a business phone line for plumbers, HVAC techs, electricians, cleaners and small crews. It answers calls while you're on a job, books the work, and texts back missed callers. It starts at $29 a month, with a 14-day free trial.

## What changes
- Add a 7th card on the Solutions page:
  - **Promise:** "The business line that picks up when you can't."
  - **Great for:** plumbers, HVAC, electricians, cleaners, handymen, landscapers, and crews of 2–5.
  - **What it does:** answers calls while you're on a job; books the job into your calendar and texts a confirmation; texts back every missed caller and screens spam.
  - **Works with Voice:** SixVox is built for trades crews. Voice is the full AI receptionist for bigger teams.
  - **Related service:** Automation.
  - **Button labels:** "Try SixVox" and "Get help setting it up". Both buttons work like the other six cards.
  - **Badge:** a "Start here" badge for trades, plus a small "From $29/mo · 14 days free" note, both taken from the SixVox site.
- Change the page heading from "Six AI tools" to "Seven AI tools", and update the page's search title and description to include SixVox.
- SixVox also shows up in the menu, the home page tools list, the footer, the Get started form ("SixVox (tool)"), and the quiz. On the quiz, "Stop missing calls & bookings" will suggest SixVox, Voice and BookMe.
- Add SixVox to the saved list of product addresses (project memory) so it stays on the site in future changes.

## Technical details
- Add an entry to `src/lib/solutions.ts` with an optional `priceNote` field, a phone-style lucide icon (e.g. `Smartphone`), and `pairsWith: "voice"`. Render `priceNote` in `src/routes/solutions.tsx`.
- Add `"sixvox"` to the `calls` goal in `start-helper.tsx`.
- Check that the home strip and the desktop dropdown grid still look right with 7 items. Add a "See all" item, or let the last card span the full row.
