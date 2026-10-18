import { SITE_URL } from "./contact";

type SeoImage = { path: string; alt: string; width?: number; height?: number };

export function seo({ title, description, path, image }: { title: string; description: string; path: string; image?: SeoImage }) {
  const url = `${SITE_URL}${path}`;
  const imageMeta = image
    ? [
        { property: "og:image", content: `${SITE_URL}${image.path}` },
        { property: "og:image:width", content: String(image.width ?? 1200) },
        { property: "og:image:height", content: String(image.height ?? 630) },
        { property: "og:image:alt", content: image.alt },
        { name: "twitter:image", content: `${SITE_URL}${image.path}` },
        { name: "twitter:image:alt", content: image.alt },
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
