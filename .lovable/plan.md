# Business card for Cody Forbes

A print-ready, two-sided business card in the same dark-and-cyan look as your website, Facebook cover and share pictures.

## Front
- Near-black background with the faint cyan grid and a soft glow.
- The Ʒʙɪ logo mark, centered, with "3bi.io" underneath in small cyan letters.
- Short line: "Your local AI team · Durant, OK".

## Back
- **Cody Forbes**, with the title "Founder & Lead Developer" under it.
- Office: 580-238-4777
- Mobile: 580-760-8568
- cody@3bi.io
- 3bi.io · Durant, OK
- Small "Google Certified Developer" badge.
- A small QR code that opens 3bi.io.

## What you get
- Standard US size (3.5 × 2 in), print-ready PDF with bleed and safe margins, both sides.
- High-resolution PNG of each side for sharing or online printers.
- I check both sides up close and fix anything that's too small, too close to the edge or hard to read.

## Assumptions to confirm
- 580-238-4777 is labeled "Office" and 580-760-8568 "Mobile".
- Title "Founder & Lead Developer". Tell me if you'd prefer a different one.

## Technical details
- Render HTML at 300 dpi (3.75 × 2.25 in with 0.125 in bleed) with Playwright, reusing the share-card fonts, inline BrandMark SVG and brand colors; QR generated with Python `qrcode`/`segno`.
- Save to `/mnt/documents/3bi-business-card.pdf`, `3bi-business-card-front.png` and `3bi-business-card-back.png`. No website files change.
