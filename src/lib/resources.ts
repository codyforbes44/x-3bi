import webp_hoverair_versa from "@/assets/resources/hoverair-versa.webp.asset.json";
import webp_roborock_saros_z70 from "@/assets/resources/roborock-saros-z70.webp.asset.json";
import webp_khadas_mind from "@/assets/resources/khadas-mind.webp.asset.json";
import webp_nike_x_hyperice_hyperslides from "@/assets/resources/nike-x-hyperice-hyperslides.webp.asset.json";
import webp_embr_wave_2 from "@/assets/resources/embr-wave-2.webp.asset.json";
import webp_lava_genie from "@/assets/resources/lava-genie.webp.asset.json";
import webp_rheofit_a1 from "@/assets/resources/rheofit-a1.webp.asset.json";
import webp_caira from "@/assets/resources/caira.webp.asset.json";
import webp_glyde from "@/assets/resources/glyde.webp.asset.json";
import webp_therabot from "@/assets/resources/therabot.webp.asset.json";
import webp_mouthpad from "@/assets/resources/mouthpad.webp.asset.json";
import webp_ecoflow_power_hat from "@/assets/resources/ecoflow-power-hat.webp.asset.json";
import img_hoverair_versa from "@/assets/resources/hoverair-versa.jpg.asset.json";
import img_roborock_saros_z70 from "@/assets/resources/roborock-saros-z70.jpg.asset.json";
import img_khadas_mind from "@/assets/resources/khadas-mind.jpg.asset.json";
import img_nike_x_hyperice_hyperslides from "@/assets/resources/nike-x-hyperice-hyperslides.jpg.asset.json";
import img_embr_wave_2 from "@/assets/resources/embr-wave-2.jpg.asset.json";
import img_lava_genie from "@/assets/resources/lava-genie.jpg.asset.json";
import img_rheofit_a1 from "@/assets/resources/rheofit-a1.jpg.asset.json";
import img_caira from "@/assets/resources/caira.jpg.asset.json";
import img_glyde from "@/assets/resources/glyde.jpg.asset.json";
import img_therabot from "@/assets/resources/therabot.jpg.asset.json";
import img_mouthpad from "@/assets/resources/mouthpad.jpg.asset.json";
import img_ecoflow_power_hat from "@/assets/resources/ecoflow-power-hat.jpg.asset.json";
/**
 * Products 3BI likes and recommends. Plain URLs for now — when affiliate
 * partnerships start, swap `url` for the tracked link and nothing else changes.
 *
 * Rules: name, maker, short neutral blurb, link. No prices, no commission
 * rates, no specs — those change constantly and we don't want to be wrong.
 */
export type ResourceSection = "featured" | "explore";

export type Resource = {
  name: string;
  maker: string;
  blurb: string;
  url: string;
  section: ResourceSection;
  /** Paste the approved affiliate tracking link here; it overrides `url`. */
  affiliateUrl?: string;
  /** Product photo from the maker's site (CDN url). */
  image?: string;
  /** Same photo as WebP. */
  imageWebp?: string;
  imageAlt?: string;
};

export type ResourceWithSlug = Resource & { slug: string };

export function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Where a click should land: the tracking link if we have one, else the plain site. */
export function destinationOf(r: Resource) {
  return r.affiliateUrl?.trim() || r.url;
}

/** Short, counted link on 3bi.io for each product. */
export function goPath(r: Resource) {
  return `/go/${slugify(r.name)}`;
}

export const resourceSections: { key: ResourceSection; label: string; note: string }[] = [
  {
    key: "featured",
    label: "Featured partners",
    note: "The gadgets we keep coming back to. If one of these catches your eye, we're happy to talk about how it might fit.",
  },
  {
    key: "explore",
    label: "More to explore",
    note: "Other interesting things on our radar — worth a look, worth a conversation.",
  },
];

const resourceList: Resource[] = [
  {
    name: "HoverAir Versa",
    maker: "Zero Zero Robotics",
    blurb: "A pocket flying camera — a drone that folds down small enough to toss in a bag, so you can get an aerial shot without hauling gear.",
    url: "https://hoverair.com/pages/versa",
    section: "featured",
  },
  {
    name: "Roborock Saros Z70",
    maker: "Roborock",
    blurb: "A robot vacuum with a robotic arm attached, so the machine that already sweeps your floor can pick up a few things too.",
    url: "https://us.roborock.com/pages/roborock-saros-z70",
    section: "featured",
  },
  {
    name: "Khadas Mind",
    maker: "Khadas",
    blurb: "A modular PC — one small computer core that drops into different bases, so the same machine works at the desk or on the move.",
    url: "https://www.khadas.com/mind",
    section: "featured",
  },
  {
    name: "Nike x Hyperice HyperSlides",
    maker: "Hyperice",
    blurb: "Heated massage slides you wear on your feet — a warm-up and mobility tool made with Nike, built for recovery between events.",
    url: "https://hyperice.com/products/hyperslide-black",
    section: "featured",
  },
  {
    name: "EcoFlow Power Hat",
    maker: "EcoFlow",
    blurb: "A solar-powered hat with a small panel along the brim, so a long day outside can top up a phone or a light as you go.",
    url: "https://us.ecoflow.com/products/solar-power-hat",
    section: "featured",
  },
  {
    name: "Embr Wave 2",
    maker: "Embr Labs",
    blurb: "A wrist thermostat — it warms or cools your wrist to make you feel comfortable, instead of turning the whole house up or down.",
    url: "https://embrlabs.com/products/embr-wave-2",
    section: "explore",
  },
  {
    name: "LAVA GENIE",
    maker: "LAVA Music",
    blurb: "A stringless smart guitar — it teaches you songs and shows you what to do next, so learning an instrument feels less lonely.",
    url: "https://store.lavamusic.com/",
    section: "explore",
  },
  {
    name: "RheoFit A1",
    maker: "RheoFit",
    blurb: "An automatic foam roller — it rolls itself along your legs and back, so the part of recovery nobody enjoys happens on its own.",
    url: "https://rheofit.com/products/rheofita1",
    section: "explore",
  },
  {
    name: "Caira",
    maker: "Camera Intelligence",
    blurb: "A MagSafe AI camera for iPhone — it sticks to the back of your phone and follows you around a room so you can film yourself hands-free.",
    url: "https://cameraintelligence.com/products/caira",
    section: "explore",
  },
  {
    name: "GLYDE",
    maker: "GLYDE",
    blurb: "An auto-fade hair clipper — it does the fading for you, so a good haircut doesn't depend on a barber's hands.",
    url: "https://glydeclipper.com/",
    section: "explore",
  },
  {
    name: "Therabot",
    maker: "Therabot",
    blurb: "A robotic leg massager — it wraps around your calves and works them for you after a long shift on your feet.",
    url: "https://therabot.com/",
    section: "explore",
  },
  {
    name: "MouthPad",
    maker: "Augmental",
    blurb: "A tongue-controlled touchpad — it sits in your mouth and lets you drive a phone or computer without your hands, which matters for a lot of people.",
    url: "https://www.augmental.tech/",
    section: "explore",
  },
];

const images: Record<string, { image: string; imageWebp: string; imageAlt: string }> = {
  "hoverair-versa": { image: img_hoverair_versa.url, imageWebp: webp_hoverair_versa.url, imageAlt: "HoverAir Versa flying camera in a studio shot" },
  "roborock-saros-z70": { image: img_roborock_saros_z70.url, imageWebp: webp_roborock_saros_z70.url, imageAlt: "Roborock Saros Z70 robot vacuum with its dock" },
  "khadas-mind": { image: img_khadas_mind.url, imageWebp: webp_khadas_mind.url, imageAlt: "Khadas Mind modular PC with its docks and screens" },
  "nike-x-hyperice-hyperslides": { image: img_nike_x_hyperice_hyperslides.url, imageWebp: webp_nike_x_hyperice_hyperslides.url, imageAlt: "Nike x Hyperice heated slide" },
  "embr-wave-2": { image: img_embr_wave_2.url, imageWebp: webp_embr_wave_2.url, imageAlt: "Embr Wave 2 wrist device" },
  "lava-genie": { image: img_lava_genie.url, imageWebp: webp_lava_genie.url, imageAlt: "LAVA GENIE stringless smart guitar" },
  "rheofit-a1": { image: img_rheofit_a1.url, imageWebp: webp_rheofit_a1.url, imageAlt: "RheoFit A1 automatic foam roller" },
  "caira": { image: img_caira.url, imageWebp: webp_caira.url, imageAlt: "Caira camera" },
  "glyde": { image: img_glyde.url, imageWebp: webp_glyde.url, imageAlt: "GLYDE hair clipper" },
  "therabot": { image: img_therabot.url, imageWebp: webp_therabot.url, imageAlt: "Therabot leg massager" },
  "mouthpad": { image: img_mouthpad.url, imageWebp: webp_mouthpad.url, imageAlt: "MouthPad tongue-controlled mouthpiece" },
  "ecoflow-power-hat": { image: img_ecoflow_power_hat.url, imageWebp: webp_ecoflow_power_hat.url, imageAlt: "EcoFlow Power Hat solar hat with chin strap" },
};

export const resources: ResourceWithSlug[] = resourceList.map((r) => {
  const slug = slugify(r.name);
  return { ...images[slug], ...r, slug };
});

export function resourceBySlug(slug: string) {
  return resources.find((r) => r.slug === slug);
}
