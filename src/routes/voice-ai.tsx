import { createFileRoute, redirect } from "@tanstack/react-router";

// Voice moved to its own site. Keep the old URL working.
export const Route = createFileRoute("/voice-ai")({
  server: {
    handlers: {
      GET: async () => new Response(null, { status: 301, headers: { Location: "https://voice.3bi.io" } }),
    },
  },
  beforeLoad: () => {
    throw redirect({ href: "https://voice.3bi.io" });
  },
});
