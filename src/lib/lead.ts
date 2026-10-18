import { z } from "zod";

export const leadSchema = z.object({
  kind: z.enum(["contact", "onboarding", "newsletter", "helper"]),
  name: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(200).optional().default(""),
  interests: z.array(z.string().max(100)).max(12).optional().default([]),
  budget: z.string().max(100).optional().default(""),
  timeline: z.string().max(100).optional().default(""),
  bestTime: z.string().max(100).optional().default(""),
  contactPref: z.string().max(40).optional().default(""),
  message: z.string().trim().max(5000).optional().default(""),
  website: z.string().max(200).optional().default(""), // honeypot
  startedAt: z.number().optional(),
});

export type Lead = z.input<typeof leadSchema>;

export async function submitLead(lead: Lead): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("/api/public/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    const json = (await res.json()) as { ok: boolean; error?: string };
    if (!res.ok || !json.ok) return { ok: false, error: json.error ?? "Something went wrong. Please try again or give us a call." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Couldn't reach us just now. Please try again or call 580-238-4777." };
  }
}
