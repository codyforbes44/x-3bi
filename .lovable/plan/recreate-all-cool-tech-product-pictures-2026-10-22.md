# Recreate all Cool Tech product pictures

## Goal
Give all 12 cards on /cool-tech a matching, high-quality set of pictures, so the page looks like one curated collection and not a mix of website screenshots.

## Approach
1. **Start from the real product.** For each item, pull the cleanest official product shot from the maker's site (product on its own, not a lifestyle scene or banner with text). That keeps every picture faithful to the actual gadget. We don't invent shapes, colors, or features.
2. **Restyle into one house look.** Edit each real shot into the same studio style:
   - Product centered with even margins, filling about 70% of the frame
   - Dark background with a soft cyan glow and a faint grid, matching the site
   - Soft floor shadow, same camera angle and lighting feel across the set
   - No text, logos added by us, badges, or prices
3. **EcoFlow Power Hat** gets a real picture too. It's currently the only card with a letter tile. If no usable official shot turns up, it keeps the tile and I'll tell you.
4. **Review every picture against the original** so the product shape, color, and branding still match. Redo any that drift.
5. **Card fit:** since the new pictures fill their own frame, cards show them edge to edge with no grey padding box. Sizes, lazy loading, and the faster image format stay as they are.
6. Check the page on desktop and phone.

## Technical details
- Source: og:image / product images pulled via website fetch; edits done with imagegen edit_image using the real photo as input (never text-only generation).
- Output 1200x630, WebP q82 plus JPEG q85 fallback, uploaded via lovable-assets. The pointer files keep the same names, so `src/lib/resources.ts` only changes for EcoFlow and any alt text updates.
- ResourceCard: switch from `object-contain p-4` on `bg-surface` to `object-cover` with no padding.
- Old assets are deleted with `lovable-assets delete` after the new ones are in.
