import { SITE_URL } from "./contact";

type SeoImage = { path: string; alt: string; width?: number; height?: number };

export function seo({ title, description, path, image }: { title: string; description: string; path: string; image?: SeoImage }) {
  const url = `${SITE_URL}${path}`;
  const img = image ?? { path: "/og-home.jpg", alt: "3BI: your local AI team in Durant, OK" };
  const imageMeta = img
    ? [
        { property: "og:image", content: `${SITE_URL}${img.path}` },
        { property: "og:image:width", content: String(img.width ?? 1200) },
        { property: "og:image:height", content: String(img.height ?? 630) },
        { property: "og:image:alt", content: img.alt },
        { name: "twitter:image", content: `${SITE_URL}${img.path}` },
        { name: "twitter:image:alt", content: img.alt },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...imageMeta,
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
