import type { MetadataRoute } from "next";
import db from "@/lib/db";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

  const products = db.prepare("SELECT slug, createdAt FROM products").all() as {
    slug: string;
    createdAt: string;
  }[];

  const staticRoutes = ["", "/products", "/about", "/rules", "/faq", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(p.createdAt),
  }));

  return [...staticRoutes, ...productRoutes];
}
