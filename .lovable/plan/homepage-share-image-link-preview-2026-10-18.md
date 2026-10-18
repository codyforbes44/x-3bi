# Homepage share image (link preview)

## What people will see
When someone shares 3bi.io in a text, Facebook, LinkedIn, X or Slack, a polished preview card appears:
- Dark near-black background with the same faint cyan grid and soft glow as the home page top.
- The new Ʒʙɪ logo top-left, with "Durant, OK · Local AI resources" in small cyan letters.
- Big headline: "Your local AI team — here to make it simple."
- A bottom line: "3bi.io · 580-238-4777".
- Plenty of empty space around the edges, so nothing gets cut off when apps crop the image (phones often show it square-ish).

## How it gets made
- Build the card in code from the real logo and site fonts, then save it as a picture. This keeps the wording sharp and spelled exactly right, which AI-drawn images often get wrong.
- Size 1200x630 (the standard every app expects), saved as a small JPG so it loads fast.
- I'll look at it full-size and at thumbnail size, and fix spacing or readability before finishing.

## Where it shows up
- Only on the home page's share info. Other pages keep the default for now.
- Note: the preview only works once the site is live at 3bi.io, because apps fetch the picture from that address.

## Technical details
- Render with Playwright from a temporary HTML file in /tmp (Space Grotesk + Inter Tight via Google Fonts, inline BrandMark SVG, CSS grid + radial glow using the brand hex values), screenshot to `public/og-home.jpg` at 1200x630.
- Extend `seo()` in `src/lib/seo.ts` with an optional `image` param that adds `og:image`, `og:image:width/height`, `og:image:alt`, `twitter:image`, using an absolute `${SITE_URL}/og-home.jpg` URL.
- Pass it from `src/routes/index.tsx` only; nothing added to `__root`.
- Verify the rendered head tags in the preview HTML.
