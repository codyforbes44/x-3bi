# 3BI site refresh: local, casual, built to bring in clients

## Goal
Reposition 3BI as Durant, OK's local AI resources provider (580-238-4777, 3bi.io). Add Solutions and Projects pages, move Voice to voice.3bi.io, rewrite all copy in a friendly plain-English voice, and send every form submission to support@3bi.io. Design for phones first.

## Navigation (mobile first)
```text
Solutions v   BookMe · Browser · Office · OS · PlanIt · Voice (external)
Services  v   AI Setup & Training · Websites · Custom Apps · Automation · Security Checkups · Social
Projects      Pricing   About   Contact   [Get started]
```
- Desktop: dropdown menus with icon, name and a one-line description.
- Mobile: full-screen sheet with expandable Solutions and Services groups, large tap areas, and Call / Text / Get started buttons pinned at the bottom.
- The existing /voice-ai page redirects permanently to https://voice.3bi.io, and the Voice link is removed.

## Pages
- **Home**: "Your local AI team in Durant, OK" hero; a Solutions strip with 6 product cards linking out; a "Not sure where to start?" helper (3 quick questions that suggest a solution or service); a "How we get you started" section in 4 steps; a featured project (woodyford.me); an FAQ for newcomers; a local service-area note (Durant, Bryan County, Texoma); and a closing call to action.
- **Solutions** (/solutions plus /solutions/$slug): a grid of all 6 products, each with what it does, who it's for, and a "Try it" link to its subdomain. Detail pages are only added for products where we have real descriptions. Otherwise each card is honest and short. Voice is listed here with an external link.
- **Services** (/services plus /services/$slug): 6 service detail pages, each covering what you get, who it's for, how it works, related solutions, and a call to action. "AI Setup & Training" is added for beginners.
- **Projects** (/projects): customer builds as cards showing a screenshot or initials, name, what we built, tags, and a "Visit site" link. It starts with woodyford.me. All entries come from one data list so new ones are easy to add.
- **Pricing**: the same tiers in friendlier wording, the Voice per-minute pricing replaced by a pointer to voice.3bi.io, plus a "free 30-min chat" note and a pricing FAQ.
- **About**: a local story (Durant, OK), plain-English principles, and a service area section.
- **Contact / Get started** (/get-started): a 3-step onboarding wizard (1. what you need, 2. about your business and budget, 3. contact details and the best time to reach you). It shows progress, saves your answers as you go, and ends with a clear "what happens next" screen. The Contact page keeps a short form and adds phone, email and an address/area block.
- **Legal**: update the contact details, keep the Twilio consent page, and point Voice terms to voice.3bi.io.

## Lead capture and email
- Every form (quick contact, onboarding wizard, newsletter/"get AI tips", and the home helper results) is sent to a single server endpoint.
- The server validates input with Zod, adds a hidden honeypot field plus a minimum time-on-form check against spam, and sends the email through Resend from `3BI Website <x@3bi.io>` to support@3bi.io, with reply-to set to the visitor.
- An optional auto-reply confirmation goes to the visitor from x@3bi.io.
- Requires connecting Resend (the connector, or a RESEND_API_KEY secret). The 3bi.io domain is already verified there.

## Site-wide best practices
- Sticky mobile bar: Get started · Call 580-238-4777 · Text.
- Local SEO: unique head() on every route, LocalBusiness + Organization JSON-LD (Durant, OK, phone), FAQ JSON-LD, sitemap.xml route, updated canonicals.
- Accessibility: visible focus states, 44px tap targets, reduced-motion support, AA contrast, skip link.
- Performance: lazy-loaded project images, no heavy libraries, and system font fallbacks.
- Replace all hardcoded hex colors in components with design tokens.
- Remove the old 1-888 number everywhere.

## Technical details
- Data: `src/lib/site-content.ts` is split into `solutions.ts`, `services.ts`, `projects.ts` and `contact.ts` (phone/email/area constants).
- Routes: `solutions.index`, `solutions.$slug`, `services.index`, `services.$slug`, `projects`, `get-started`, `sitemap[.]xml`, and `voice-ai` (server redirect). Remove the old voice page content.
- API: `src/routes/api/public/lead.ts` (POST, Zod, honeypot) calls a Resend helper in `src/lib/email.server.ts` through the connector gateway. `api/contact.ts` is removed.
- Header: shadcn NavigationMenu on desktop, Sheet plus Accordion on mobile.
- Record the decisions in AGENTS.md.

## Open items to confirm during build
- Real one-line descriptions for BookMe, Browser, Office, OS and PlanIt (placeholders will be clearly generic until provided).
- A street address for Durant, or service area only.
