import type { MetadataRoute } from "next";
import { allPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/about", "/blog", "/contact"].map((p) => ({ url: `${SITE_URL}${p}` }));
  const posts = allPosts().map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...posts];
}
