# 3BI site refresh: local AI provider, Solutions, Projects, onboarding

## Positioning
- 3BI is a **local AI resources provider in Durant, OK**. It sells products (Solutions) and services, aimed at small and mid-size businesses that are new to AI.
- The main phone number becomes **580-238-4777** everywhere: header, footer, sticky mobile bar, contact page and legal pages. Email stays support@3bi.io. The 1-888 number is removed.
- The official address is https://3bi.io. Every page's search and share info points there.
- All wording gets rewritten to sound casual and plain, with no jargon. Each page focuses on helping people get started with AI: "Not sure where to start? We'll walk you through it."

## Navigation (mobile first)
```text
Solutions v   Services v   Projects   Pricing   About   [Get started]
```
- **Solutions dropdown:** BookMe, Browser, Office, OS, PlanIt, Voice. Each item has a one-line description and links to its own page.
- **Services dropdown:** Websites, Custom Apps, Automation, Security Checkups, Social Marketing, AI Setup & Training (new; this supports the "help people adopt AI" goal).
- **Desktop:** dropdown menus with icons. **Mobile:** a full-screen menu with expandable groups, large tap targets, and the phone and "Get started" buttons pinned to the bottom.
- The separate Voice AI page is removed. Voice becomes a Solutions entry that links out to voice.3bi.io, and the old /voice-ai address redirects to /solutions.

## Pages
1. **Home**
   - Opening section: "Local AI help for Durant and beyond," with Get started and See solutions buttons.
   - A short strip of 6 Solutions cards.
   - Service highlights.
   - "How it works" in 4 steps.
   - Featured project (woodyford.me).
   - A local trust strip: Durant-based, you own your stuff, real humans answer.
   - FAQ, then a final call to action.
2. **Solutions** (/solutions): a grid of the 6 products. Each card shows what it does, who it's for, and a "Visit" button that opens the product's site in a new tab. Each product also gets its own short page (/solutions/bookme and so on) with what it is, key features, and a "Try it" or "Talk to us" button.
3. **Services** (/services): an overview page plus a short page for each service, each with deliverables, typical timeline, starting price and a call to action.
4. **Projects** (/projects): cards for customer builds showing a screenshot or thumbnail, the client type, what was built, the services used, and a live link. It starts with woodyford.me and is easy to add to later.
5. **Pricing:** updated to the new lineup, with a "Solutions" section (pricing labelled "starting at" or "contact us") and the services packages. The Voice per-minute pricing moves to a note linking to voice.3bi.io.
6. **About:** the local Durant story, mission, how we work, and service area (Durant, Texoma, and remote).
7. **Contact and onboarding:** see below.
8. **Legal pages:** updated with the new phone number and Durant, OK location. The messaging consent page stays.

## Getting new clients
- **"Get started" step-by-step form** (/get-started), mobile first, one question per screen:
  1. What do you need? (Solutions, services, or "not sure")
  2. Business type and size
  3. Timeline and budget range
  4. Contact details and preferred contact method (call, text or email)
  5. Confirmation page with what happens next (a reply within 1 business day), plus Call Now and Book a Time buttons. Book a Time uses BookMe.
- Answers are saved on the device as you go, so leaving and coming back doesn't lose progress. A progress bar shows how far along you are.
- **"Which solution fits me?"** quiz: 3 questions on the Solutions page that recommend products.
- **Everywhere:**
  - The sticky mobile bar shows Call 580-238-4777, Text, and Get started.
  - Tap-to-call phone links.
  - Short FAQ blocks on the main pages.
  - A "New to AI?" free 30-minute consult offer.

## Quality pass
- Mobile first: tap targets of at least 44px, readable type, no sideways scrolling, and the sticky bar never covers content.
- Accessibility: keyboard-friendly menus, visible focus outlines, menus announced correctly to screen readers, good contrast, and reduced motion for people who prefer it.
- Search: a unique title and description for every page, LocalBusiness info (Durant, OK, phone, area served), a sitemap, and Organization info.
- Speed: lazy-loaded images, a small set of fonts, and no heavy libraries.

## Items to confirm
- **Woody Ford:** the earlier rules banned Woody Ford from the public brand. This plan follows your new instruction and lists woodyford.me as a customer project only.
- **Product web addresses:** the addresses you gave (bookme3bi.io and so on) are used exactly as written. If they should be subdomains like bookme.3bi.io, that's a one-line change.
- **Product descriptions:** these are written from the product names (booking, browser, office suite, operating system, planning, voice) until you send real details.
- **Pricing:** starting prices for the Solutions are shown as "Contact us" unless you send numbers.

## Technical details
- Content lives in one shared place: `solutions`, `services` (with slugs), `projects`, and `faqs` in src/lib/site-content.ts, plus a `site` config holding phone, email, address and URL.
- New pages: solutions.tsx, solutions.$slug.tsx, services.$slug.tsx (with services.tsx as overview, plus services.index.tsx if needed), projects.tsx, get-started.tsx. voice-ai.tsx becomes a redirect to /solutions.
- Menus are built with the shadcn NavigationMenu (desktop) and Sheet with Accordion (mobile).
- The step-by-step form uses React state, zod validation for each step, and localStorage read inside an effect. It submits to the existing /api/contact, whose schema is extended with optional fields for business type, budget, timeline and contact preference.
- Search info: absolute https://3bi.io canonical and og:url on leaf pages only. LocalBusiness and Organization structured data on the root and home pages. public/sitemap.xml lists every page.
- Replace hardcoded hex background classes with semantic design tokens.
