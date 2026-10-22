import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";
import { resources } from "@/lib/resources";
import { esc, INBOX, sendEmail } from "@/lib/email.server";

export const Route = createFileRoute("/api/public/digest")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const since = new Date(Date.now() - 7 * 864e5).toISOString();
        const { data, error } = await supabaseAdmin.from("resource_clicks").select("slug").gte("created_at", since).limit(100000);
        if (error) return new Response("Query failed", { status: 500 });

        const counts = new Map<string, number>();
        for (const row of data ?? []) counts.set(row.slug, (counts.get(row.slug) ?? 0) + 1);
        const rows = resources
          .map((r) => ({ name: r.name, n: counts.get(r.slug) ?? 0 }))
          .sort((a, b) => b.n - a.n);
        const total = rows.reduce((a, r) => a + r.n, 0);

        const html = `<h2>Cool Tech clicks — last 7 days</h2><p>Total: <b>${total}</b></p><table cellpadding="6">${rows
          .map((r) => `<tr><td>${esc(r.name)}</td><td align="right">${r.n}</td></tr>`)
          .join("")}</table><p>Revenue lives in the admin page: https://3bi.io/admin/resources</p>`;
        await sendEmail({ to: INBOX, subject: `Cool Tech clicks this week: ${total}`, html });
        return Response.json({ ok: true, total });
      },
    },
  },
});
