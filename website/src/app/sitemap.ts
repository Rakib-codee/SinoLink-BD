import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sinolinkbd.com";

  const staticPages = [
    "",
    "/services",
    "/products",
    "/how-it-works",
    "/pricing",
    "/about",
    "/contact",
    "/get-quote",
    "/tracking",
    "/blog",
    "/login",
    "/register",
  ];

  const blogSlugs = [
    "alibaba-vs-1688",
    "import-requirements-bangladesh",
    "product-quality-check",
    "shipping-air-vs-sea",
    "top-products-2025",
    "payment-methods-china",
  ];

  const pages: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/get-quote" ? 0.9 : 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...blogPages];
}
