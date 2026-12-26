import type { MetadataRoute } from "next";
import { starterServices } from "@/lib/service-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", "/contact", "/privacy", ...starterServices.map((service) => `/services/${service.slug}`)];
  return paths.map((path) => ({ url: `https://sastrava.com${path}` }));
}
