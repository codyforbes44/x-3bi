# Facebook cover photo for 3BI

A ready-to-upload Facebook cover that matches your website and link previews.

## What it looks like
- Near-black background with the faint cyan grid and a soft glow, the same look as the home page.
- Left side: the Ʒʙɪ logo, then the headline "Your local AI team — here to make it simple." with the cyan gradient on "local AI team."
- Under the headline: "AI setup & training · Websites · Apps & automation · Ready-to-use AI tools".
- Bottom line: "3bi.io · 580-238-4777 · Durant, OK", plus a small "Google Certified Developer" badge.
- The right side stays mostly empty so nothing sits under the profile picture or the buttons on phones. Everything important stays in the middle area that Facebook never crops.
- No made-up stats and no names.

## What you get
- `3bi-facebook-cover.jpg`: 1640×624, sharp on desktop and phones, small file.
- I check it against how Facebook crops covers on desktop (820×312) and mobile (640×360) and fix anything that gets cut off.

## Technical details
- Rendered with Playwright from an HTML card based on `/tmp/browser/og/card.html`, using the same fonts, inline BrandMark SVG and colors, so the text comes out crisp instead of AI-drawn.
- Saved to `/mnt/documents/3bi-facebook-cover.jpg`. The website files stay the same.
