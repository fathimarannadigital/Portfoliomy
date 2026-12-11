import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { SERVICE_PAGES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/blog", "/contact"].map(
    (route) => ({
      url: `${SITE_CONFIG.url}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const serviceRoutes = SERVICE_PAGES.map((service) => ({
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
