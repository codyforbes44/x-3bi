# Showcase Browser's "one prompt, full website" feature

## What the recording shows
In Browser by 3BI, you flip the address bar toggle from **Web** to **Create**, type one sentence (e.g. "Build a real estate website"), and Browser builds a full, polished website right in the tab. In the recording it took about 33 seconds.

## Home page
New band right after the "Ready-to-use AI tools" grid (before the OS band):
- Eyebrow "Browser · Create mode"; headline "Type one sentence. Get a whole website."
- Short casual copy: flip to Create, describe what you want, watch it build in about 30 seconds.
- A mock Browser window made in code (not a picture): address bar with the Web/Create toggle set to Create, the prompt "Build a real estate website" typing itself out, then a simple sketched page fading in. Stays still for people who turn off motion.
- 3 steps: Flip to Create, Describe it, Watch it build.
- Buttons: "Try it in Browser" (browser.3bi.io) and "Want us to finish it for you?" (Website services).

## Solutions page
- Browser card: new highlighted "Unique: builds a website from one prompt" badge, and the bullets updated to lead with this feature (keep search/summary bullets).
- Browser tagline updated to "Search the web, or build a website from one sentence."
- Small "Create mode" callout strip under the Browser card text with the same 3 steps.

## Notes
- No made-up stats; "about 30 seconds" comes from the recording.
- Browser's "Works with" stays Office; its related service changes to Website development since that's the natural next step.

## Technical details
- New `src/components/site/browser-create-demo.tsx` (pure CSS/React typing animation, `prefers-reduced-motion` respected, semantic tokens only).
- `src/lib/solutions.ts`: add optional `highlight` field; update Browser tagline/bullets/service.
- `src/routes/index.tsx` and `src/routes/solutions.tsx` render the band and badge; update Solutions SEO description to mention it.
