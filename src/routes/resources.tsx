import { createFileRoute, redirect } from "@tanstack/react-router";

// The page is now at /cool-tech. Keep the old URL working.
export const Route = createFileRoute("/resources")({
  server: {
    handlers: {
      GET: async () => new Response(null, { status: 301, headers: { Location: "/cool-tech" } }),
    },
  },
  beforeLoad: () => {
    throw redirect({ to: "/cool-tech" });
  },
});
