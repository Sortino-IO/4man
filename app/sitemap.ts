import type { MetadataRoute } from "next";
import { allPagePaths, allPostSlugs } from "@/lib/content";

const ORIGIN = "https://www.4man.co.il";

const EXCLUDED_PATHS = new Set([
  "/profile/info43978/profile",
  "/profile/analyst40868/profile",
  "/profile/erez18010338144/profile",
  "/inquiry-services-page",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...allPagePaths(), ...allPostSlugs().map((slug) => `/post/${slug}`)].filter(
    (path) => !EXCLUDED_PATHS.has(path),
  );
  const seen = new Set<string>();
  const urls: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const url = new URL(path, ORIGIN).href;
    if (seen.has(url)) continue;
    seen.add(url);
    urls.push({ url });
  }
  return urls;
}
