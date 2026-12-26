import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/dashboard", "/account", "/profile"] }, sitemap: "https://sastrava.com/sitemap.xml" };
}
