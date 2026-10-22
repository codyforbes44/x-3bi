import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/lib/services";
import { SITE_URL } from "@/lib/contact";
import { assessments } from "@/lib/assessments";

const paths = ["/", "/solutions", "/services", ...services.map((s) => `/services/${s.slug}`), "/projects", "/cool-tech", "/security-assessments", ...assessments.map((a) => `/security-assessments/${a.slug}`), "/pricing", "/about", "/contact", "/get-started", "/privacy", "/terms", "/affiliate-disclosure", "/twilio-consent"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${SITE_URL}${p}</loc></url>`).join("")}</urlset>`;
        return new Response(body, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
