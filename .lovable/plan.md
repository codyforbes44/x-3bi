# Replace all logo instances with the new ƷBI mark

The uploaded mark (teal ringed rounded square with a glowing center dot) replaces the placeholder "3" badge everywhere.

## Where it appears
- Header logo (desktop and the phone menu)
- Footer logo
- Browser tab icon (favicon), plus the home-screen icon on phones
- Logo listed in Google's business info

The "Ʒʙɪ" wordmark text next to the mark stays as it is.

## Technical details
- New `src/components/site/brand-mark.tsx`: inline SVG from the upload, with unique gradient ids (`useId`) so header and footer copies don't collide; `aria-hidden` since the link already has an aria-label. Sizes via `className` (size-8).
- `site-header.tsx` and `site-footer.tsx`: replace the "3" span with `<BrandMark />`.
- Copy the SVG to `public/favicon.svg`; render `public/favicon.png` (64px) and `public/apple-touch-icon.png` (180px) with magick for fallbacks.
- `__root.tsx`: icon links -> favicon.svg (image/svg+xml), favicon.png, apple-touch-icon; JSON-LD `logo` -> `https://3bi.io/favicon.svg`. Delete `public/favicon.ico`.
- Verify header/footer at 393px wide and the tab icon with Playwright.
