import { createFileRoute } from "@tanstack/react-router";
import { destinationOf, resourceBySlug } from "@/lib/resources";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse/i;

export const Route = createFileRoute("/go/$slug")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const r = resourceBySlug(params.slug);
        if (!r) return new Response("Not found", { status: 404 });
        const ua = request.headers.get("user-agent") ?? "";
        if (ua && !BOT.test(ua)) {
          try {
            let referrerPath: string | null = null;
            const ref = request.headers.get("referer");
            if (ref) {
              try {
                referrerPath = new URL(ref).pathname.slice(0, 200);
              } catch {
                referrerPath = null;
              }
            }
            const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
            await supabaseAdmin.from("resource_clicks").insert({ slug: r.slug, referrer_path: referrerPath });
          } catch (e) {
            console.error("click log failed", e);
          }
        }
        return new Response(null, {
          status: 302,
          headers: { Location: destinationOf(r), "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
        });
      },
    },
  },
});
