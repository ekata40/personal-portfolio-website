import type { MetadataRoute } from "next";
import { posts } from "@/content/blog-posts";
import { services } from "@/content/services";
import { site } from "@/content/site";

const publicPages = ["/", "/about", "/services", "/blog", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...publicPages,
    ...services.map(({ slug }) => `/services/${slug}`),
    ...posts.map(({ slug }) => `/blog/${slug}`),
  ];
  const urls = new Set(paths.map((path) => new URL(path, site.url).href));

  return Array.from(urls, (url) => ({ url }));
}
