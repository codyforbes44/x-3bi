import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { resources } from "@/lib/resources";

async function assertAdmin(ctx: { supabase: any; userId: string }) {
  const { data } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (!data) throw new Error("Forbidden");
}

export const getAffiliateReport = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) return { isAdmin: false as const, rows: [], revenue: [] };
    const [{ data: stats, error: e1 }, { data: revenue, error: e2 }] = await Promise.all([
      context.supabase.rpc("resource_click_stats"),
      context.supabase.from("affiliate_revenue").select("id, slug, month, amount_cents, note").order("month", { ascending: false }),
    ]);
    if (e1 || e2) throw new Error("Could not load report");
    const rows = resources.map((r) => {
      const s = stats?.find((x: { slug: string }) => x.slug === r.slug);
      const rev = (revenue ?? []).filter((x) => x.slug === r.slug).reduce((a, x) => a + x.amount_cents, 0);
      return {
        slug: r.slug,
        name: r.name,
        tracked: !!r.affiliateUrl,
        last7: Number(s?.last_7 ?? 0),
        last30: Number(s?.last_30 ?? 0),
        allTime: Number(s?.all_time ?? 0),
        revenueCents: rev,
      };
    });
    return { isAdmin: true as const, rows, revenue: revenue ?? [] };
  });

const revenueSchema = z.object({
  slug: z.string().refine((s) => resources.some((r) => r.slug === s), "Unknown product"),
  month: z.string().regex(/^\d{4}-\d{2}$/),
  amount: z.number().min(0).max(1_000_000),
  note: z.string().max(200).optional(),
});

export const addRevenue = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => revenueSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from("affiliate_revenue").insert({
      slug: data.slug,
      month: `${data.month}-01`,
      amount_cents: Math.round(data.amount * 100),
      note: data.note || null,
    });
    if (error) throw new Error("Could not save");
    return { ok: true };
  });

export const deleteRevenue = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from("affiliate_revenue").delete().eq("id", data.id);
    if (error) throw new Error("Could not delete");
    return { ok: true };
  });
