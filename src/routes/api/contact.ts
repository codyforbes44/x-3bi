import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  company: z.string().max(200).optional().default(""),
  interest: z.string().max(100),
  message: z.string().min(1).max(5000),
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
          return Response.json(
            { ok: false, error: "Please check the form fields and try again." },
            { status: 400 },
          );
        }

        // Stub: delivery integration is not connected yet.
        return Response.json({
          ok: true,
          message:
            "Request received. A 3BI engineer will reply within one business day.",
        });
      },
    },
  },
});
