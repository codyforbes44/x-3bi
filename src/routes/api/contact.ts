import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const opt = (n: number) => z.string().max(n).optional().default("");

const schema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  company: opt(200),
  interest: z.string().max(100),
  message: z.string().min(1).max(5000),
  phone: opt(40),
  businessType: opt(100),
  teamSize: opt(50),
  timeline: opt(50),
  budget: opt(50),
  contactPref: opt(20),
});

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = schema.safeParse(payload);
        if (!parsed.success) {
          return Response.json({ ok: false, error: "Please check the form fields and try again." }, { status: 400 });
        }
        // Stub: delivery integration is not connected yet.
        return Response.json({ ok: true, message: "Got it! We'll get back to you within one business day." });
      },
    },
  },
});
