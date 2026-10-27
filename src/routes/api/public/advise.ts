import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createOpenAI } from "@ai-sdk/openai";
import { Output, streamText } from "ai";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";

const input = z.object({ description: z.string().trim().min(10).max(1500) });

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];
const solutionSlugs = solutions.map((s) => s.slug) as [string, ...string[]];

const advice = z.object({
  summary: z.string(),
  services: z.array(z.object({ slug: z.enum(serviceSlugs), why: z.string() })),
  solutions: z.array(z.object({ slug: z.enum(solutionSlugs), why: z.string() })),
  nextStep: z.object({ action: z.enum(["free_chat", "get_started", "try_tool", "call"]), text: z.string() }),
});

const catalog = [
  "SERVICES:",
  ...services.map((s) => `- ${s.slug}: ${s.title} (${s.price} ${s.unit}) — ${s.summary}`),
  "SOLUTIONS (ready-made tools):",
  ...solutions.map((s) => `- ${s.slug}: ${s.name} — ${s.tagline} Great for: ${s.forWho}${s.priceNote ? ` (${s.priceNote})` : ""}`),
].join("\n");

const instructions = `You are the friendly project advisor for 3BI, a local AI resources provider in Durant, OK (phone 580-217-8444).
A prospective client describes what they need. Recommend 1-3 services and 0-3 solutions from the catalog ONLY, using exact slugs. Never invent services or features. Only quote prices exactly as listed in the catalog (starting prices only, never estimate totals).
Write in casual, plain English for people new to AI. "summary": one or two sentences restating their need. Each "why": one short sentence tied to their situation.
"nextStep": pick the best action (free_chat = free 30-min chat, get_started = fill out onboarding, try_tool = try a recommended tool themselves, call = call 580-217-8444 for urgent needs) and explain it in one sentence.
If the request is unrelated to business/tech help, give a polite summary, empty arrays, and nextStep free_chat.

${catalog}`;

export const Route = createFileRoute("/api/public/advise")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = input.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Tell us a bit more (10–1500 characters)." }, { status: 400 });
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return Response.json({ error: "Advisor isn't configured yet." }, { status: 500 });

        const provider = createOpenAI({
          baseURL: "https://ai.gateway.lovable.dev/v1",
          apiKey,
          headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
        });
        try {
          const result = streamText({
            model: provider.responses("openai/gpt-6-astra"),
            system: instructions,
            prompt: parsed.data.description,
            output: Output.object({ schema: advice }),
            abortSignal: request.signal,
            maxRetries: 0,
            providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low" } },
          });
          const out = await result.output;
          return Response.json(out);
        } catch (e) {
          if (request.signal.aborted) return new Response(null, { status: 499 });
          const status = (e as { statusCode?: number }).statusCode;
          const msg =
            status === 429 ? "Lots of folks asking right now — try again in a minute."
            : status === 402 || status === 403 ? "The advisor is taking a break. Call 580-217-8444 and we'll help directly."
            : "Something went wrong. Try again, or call 580-217-8444.";
          console.error("advise failed", status, e);
          return Response.json({ error: msg }, { status: status && status >= 400 ? status : 502 });
        }
      },
    },
  },
});
