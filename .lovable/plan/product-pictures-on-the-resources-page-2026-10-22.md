# Product pictures on the Resources page

## What you get
- Each of the 12 product cards on /resources shows a clean picture of the actual product, taken from that product's own website (the same picture the maker uses when their page is shared).
- Pictures sit at the top of each card in the same rounded, cyan-edged frame used on the Solutions page, so the page looks like the rest of the site.
- If a maker's site has no usable picture (blocked, a logo only, or a blurry one), that card keeps its current letter tile, and I'll tell you which ones so you can send a better photo.
- Clicking the picture goes through the same counted link as the "Visit" button, so clicks are still tracked.

## How the pictures are picked
1. Visit each product link and read the picture the maker offers for link previews; if that's a logo or banner with no product, look on the page for the main product photo instead.
2. Prefer a clear product shot on a plain or simple background; skip pictures that are mostly text, ads, or people's faces.
3. Check every picture by eye before using it.

## Good habits
- Pictures load only as you scroll, with a fixed shape so the page doesn't jump.
- Plain descriptive alt text for each (for example "HoverAir Versa pocket drone").
- Pictures are stored on the fast image host, not in the site code.
- These are the makers' own marketing photos; using them to link to their products is normal for partner pages, but once a program approves you, their partner kit may have official photos to swap in.

## Technical details
- Fetch each URL, read `og:image` / `twitter:image` (fall back to the main product image), download to /tmp, resize/crop to 1200x630 with ImageMagick, upload via `lovable-assets` to `src/assets/resources/<slug>.jpg.asset.json`.
- Add optional `image` + `imageAlt` to `Resource` in `src/lib/resources.ts`.
- In `src/routes/resources.tsx`, render the image frame at the top of `ResourceCard` (aspect-[1200/630], lazy, wrapped in the `goPath(r)` link with `rel="sponsored noopener"`); keep the monogram as fallback.
- Add a test that every `image` (when set) is a CDN asset URL; existing tests stay as-is. Check desktop and phone sizes with Playwright.
