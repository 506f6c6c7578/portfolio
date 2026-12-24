import type { APIRoute } from "astro";
import { site } from "@/config/site";

export const GET: APIRoute = () => {
  const sitemapUrl = new URL("/sitemap-index.xml", site.url).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`);
};
