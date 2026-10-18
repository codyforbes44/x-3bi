import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/voice-ai")({
  beforeLoad: () => {
    throw redirect({ to: "/solutions/$slug", params: { slug: "voice" }, statusCode: 301 });
  },
});
