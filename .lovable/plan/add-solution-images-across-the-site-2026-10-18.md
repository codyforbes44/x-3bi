# Add solution images across the site

## Image mapping
- BookMe: calendar side only (cropped so the old "bookme.bet" name is gone)
- PlanIt: plan.It card
- SixVox: phone "picks up" card
- Voice: "Talk to AI" waveform card
- OS: "Operating system for your business" card, plus the living-room TV/phone photo as a lifestyle image
- Office: "3BI Mail — Email on your own domain" card
- Browser: no image yet, keeps its icon tile in the same frame so the cards line up

## Where they appear
1. **Solutions page**: each card gets its picture at the top (wide 1200x630 frame, rounded, subtle cyan border). Tap the picture to open the tool.
2. **Home page**: the tools strip becomes picture cards (picture + name + one line). Below it, a new "One screen for everything" band using the OS living-room photo with a short line and a "See OS" link.
3. **Services pages**: each service's "related tools" links show a small picture thumbnail.
4. **Solutions page share image**: use a simple 3BI family card (reuse the home share image) — product images stay on their own sites.

## Best practices
- Pictures load lazily below the first screen; fixed width/height so nothing jumps while loading.
- Clear descriptive alt text for each picture.
- Phones: full-width pictures, text stays readable; no text added on top of pictures.
- Images served from the fast image host, not stored in the site code.

## Technical details
- Upload each image with `lovable-assets` to `src/assets/solutions/*.jpg.asset.json`; BookMe cropped first with ImageMagick (right ~45%) in /tmp.
- Add optional `image` + `imageAlt` to the `Solution` type in `src/lib/solutions.ts`; pages render from that data.
- Shared `SolutionImage` component (aspect-[1200/630], loading="lazy", decoding="async").
