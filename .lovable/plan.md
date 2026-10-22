# Affiliate click tracking + revenue reports for Resources

## What you get
- Every product button on /resources goes through a short 3bi.io link (like `3bi.io/go/hoverair-versa`). The click gets counted, then the visitor lands on the product site. Visitors notice nothing different.
- Each product has an empty spot for a tracking link. Until you add one, visitors go to the plain product site. Once a program approves you, paste in their link and it's live with no other changes.
- **Private admin page** (/admin/resources, sign-in required, only you):
  - Clicks per product for the last 7 days, last 30 days and all time
  - A form to enter revenue each affiliate network reports (product, month, amount, note), so you see clicks and earnings side by side
  - Revenue only comes from the networks' own reports. The site can't see sales, so it never estimates them.
- **Weekly email** to support@3bi.io on Mondays: clicks per product for the past week, plus totals.

## Privacy and honesty
- No cookies and no personal data stored: only product, time, and which page sent the click. Bots get filtered out.
- The affiliate note on the page stays. The Privacy page gets one line about counting link clicks.

## Technical details
- Turn on Lovable Cloud: tables `resource_clicks` (slug, created_at, referrer path) and `affiliate_revenue` (slug, month, amount_cents, note), plus a `user_roles` table with an admin role (`has_role`). RLS: only admins can read; clicks are written only by the server.
- `src/lib/resources.ts`: add `slug` and an optional `affiliateUrl` to each item; the link goes to `affiliateUrl ?? url`.
- Server route `src/routes/go.$slug.ts`: look up the slug from the list (unknown → 404, so it can't send people to random sites), skip bots, save the click with the admin client, then a 302 redirect. Product buttons keep `target="_blank" rel="sponsored noopener"`.
- Admin: email sign-in at /auth, page at `_authenticated/admin.resources.tsx`, and server functions using `requireSupabaseAuth` plus an admin role check. I'll make your account the admin once you sign up.
- Weekly email: `/api/public/digest` server route protected by a secret, called by a weekly scheduled job, sent through the existing Resend setup from x@3bi.io.
- Tests: an unknown slug is rejected, `affiliateUrl` beats `url`, and every product has a unique slug.
