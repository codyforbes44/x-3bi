import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { addRevenue, deleteRevenue, getAffiliateReport } from "@/lib/affiliate.functions";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_authenticated/admin/resources")({
  head: () => ({
    meta: [
      { title: "Cool Tech clicks & revenue | 3BI admin" },
      { name: "description", content: "Private affiliate report." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminResources,
});

const usd = (c: number) => (c / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function AdminResources() {
  const fetchReport = useServerFn(getAffiliateReport);
  const add = useServerFn(addRevenue);
  const del = useServerFn(deleteRevenue);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data, isLoading, error } = useQuery({ queryKey: ["affiliate-report"], queryFn: () => fetchReport() });
  const [form, setForm] = useState({ slug: "", month: new Date().toISOString().slice(0, 7), amount: "", note: "" });
  const [msg, setMsg] = useState<string | null>(null);

  async function signOut() {
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await add({ data: { slug: form.slug, month: form.month, amount: Number(form.amount), note: form.note } });
      setForm({ ...form, amount: "", note: "" });
      setMsg("Saved.");
      qc.invalidateQueries({ queryKey: ["affiliate-report"] });
    } catch {
      setMsg("Couldn't save — check the fields.");
    }
  }

  if (isLoading) return <p className="px-4 py-20 text-center text-muted-foreground">Loading…</p>;
  if (error) return <p className="px-4 py-20 text-center">Couldn't load the report.</p>;
  if (!data?.isAdmin)
    return (
      <section className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Not an admin yet</h1>
        <p className="mt-3 text-muted-foreground">Your account is signed in but doesn't have admin access.</p>
        <Button className="mt-6" variant="outline" onClick={signOut}>Sign out</Button>
      </section>
    );

  const totals = data.rows.reduce(
    (a, r) => ({ w: a.w + r.last7, m: a.m + r.last30, t: a.t + r.allTime, rev: a.rev + r.revenueCents }),
    { w: 0, m: 0, t: 0, rev: 0 },
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Cool Tech: clicks &amp; revenue</h1>
        <Button variant="outline" onClick={signOut}>Sign out</Button>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Clicks are counted on 3bi.io. Revenue only shows what you enter from each affiliate network's reports.
      </p>

      <div className="panel mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left font-mono text-xs text-muted-foreground">
            <tr>
              <th className="p-3">Product</th><th className="p-3">Link</th>
              <th className="p-3 text-right">7 days</th><th className="p-3 text-right">30 days</th>
              <th className="p-3 text-right">All time</th><th className="p-3 text-right">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.slug} className="border-t border-border">
                <td className="p-3 font-medium">{r.name}</td>
                <td className="p-3 text-muted-foreground">{r.tracked ? "Tracking" : "Plain"}</td>
                <td className="p-3 text-right">{r.last7}</td>
                <td className="p-3 text-right">{r.last30}</td>
                <td className="p-3 text-right">{r.allTime}</td>
                <td className="p-3 text-right">{usd(r.revenueCents)}</td>
              </tr>
            ))}
            <tr className="border-t border-border font-semibold">
              <td className="p-3">Total</td><td />
              <td className="p-3 text-right">{totals.w}</td><td className="p-3 text-right">{totals.m}</td>
              <td className="p-3 text-right">{totals.t}</td><td className="p-3 text-right">{usd(totals.rev)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 font-display text-xl font-semibold">Add revenue from a network report</h2>
      <form onSubmit={save} className="panel mt-4 grid gap-3 p-5 sm:grid-cols-5">
        <select
          required aria-label="Product" value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm sm:col-span-2"
        >
          <option value="">Choose product…</option>
          {data.rows.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}
        </select>
        <Input type="month" required aria-label="Month" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} />
        <Input type="number" required min={0} step="0.01" placeholder="Amount $" aria-label="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <Button type="submit">Save</Button>
        <Input className="sm:col-span-5" placeholder="Note (optional, e.g. network name)" aria-label="Note" maxLength={200} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        {msg && <p className="text-sm text-muted-foreground sm:col-span-5">{msg}</p>}
      </form>

      {data.revenue.length > 0 && (
        <ul className="mt-6 space-y-2 text-sm">
          {data.revenue.map((x) => (
            <li key={x.id} className="panel flex items-center justify-between gap-3 p-3">
              <span>
                {data.rows.find((r) => r.slug === x.slug)?.name ?? x.slug} · {x.month.slice(0, 7)} · {usd(x.amount_cents)}
                {x.note ? ` · ${x.note}` : ""}
              </span>
              <Button size="sm" variant="ghost" onClick={async () => { await del({ data: { id: x.id } }); qc.invalidateQueries({ queryKey: ["affiliate-report"] }); }}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
