import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://nikitaberezhnyj.github.io/QuickCV";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${BASE}/` }, { url: `${BASE}/generator/` }];
}
