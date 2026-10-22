<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- Site content (solutions, services, projects, contact details) lives in data modules under `src/lib/`; pages and nav render from them so one edit updates everywhere.
- All visitor forms post to `/api/public/lead`, which validates with the shared schema in `src/lib/lead.ts` and emails via Resend (connector gateway) in `src/lib/email.server.ts`; one endpoint keeps spam checks and delivery consistent.
- Per-page SEO uses the `seo()` helper in `src/lib/seo.ts`; keeps titles, OG tags, and canonicals uniform.
- Solutions are external subdomains linked out, not routes on this site; each product owns its own site.
- Cool Tech product links go through /go/$slug, which logs a click server-side and redirects to affiliateUrl ?? url; only known slugs redirect, so there's no open redirect.
- Claims that depend on a partnership we don't hold yet (Amazon Associates) stay behind an exported flag in `src/lib/affiliate-note.ts`, so no page asserts them until that partnership is actually live.
