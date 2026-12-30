import type { MetadataRoute } from "next";
import { products, productPath } from "@/lib/data";
import { updates } from "@/lib/updates";
import { webGames, playPath } from "@/lib/arcade";
import { siteOrigin } from "@/lib/seo";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const pages = [
    "/",
    "/games/",
    ...webGames.map(playPath),
    "/products/",
    "/studio/",
    "/updates/",
    "/contact/",
    "/privacy/",
    "/privacy/tidynooks/",
    "/privacy/squishy-drops/",
    "/privacy/fix-harbor/",
    "/privacy/woolvista/",
    "/privacy/idle-blacksmith/",
    "/privacy/galegrid/",
    "/privacy/chromafx/",
    "/privacy/bastion-core/",
    "/privacy/mecha-forge/",
    "/privacy/skygate/",
    "/privacy/iron-keep/",
    "/privacy/wild-waters/",
    "/privacy/roast-and-pour/",
    "/privacy/abyssal-rig/",
    "/privacy/fitform-3d/",
    "/privacy/clearroll/",
    "/privacy/vistral/",
  ];
  return [
    ...pages.map((path) => ({ url: new URL(path, siteOrigin).href })),
    ...products.map((product) => ({
      url: new URL(productPath(product), siteOrigin).href,
      lastModified: product.updated,
    })),
    ...updates.map((update) => ({
      url: new URL(`/updates/${update.slug}/`, siteOrigin).href,
      lastModified: update.date,
    })),
  ];
}
