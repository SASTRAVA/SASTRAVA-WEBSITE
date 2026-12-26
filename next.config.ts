import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  serverExternalPackages: ["@prisma/client"],
  async redirects() {
    return [
      { source: "/learn", destination: "/services/edtech", permanent: true },
      { source: "/build", destination: "/services/software-development", permanent: true },
      { source: "/grow", destination: "/services/digital-marketing", permanent: true },
      { source: "/digital-marketing", destination: "/services/digital-marketing", permanent: true },
      { source: "/digital-marketing/seo", destination: "/services/digital-marketing", permanent: true },
      { source: "/ai", destination: "/services/software-development", permanent: true },
      { source: "/ai/genai", destination: "/services/software-development", permanent: true },
      { source: "/cybersecurity", destination: "/services/cybersecurity", permanent: true },
      { source: "/cybersecurity/penetration-testing", destination: "/services/cybersecurity", permanent: true },
      { source: "/cybersecurity/security-audits", destination: "/services/cybersecurity", permanent: true },
      { source: "/security", destination: "/services/cybersecurity", permanent: true },
      { source: "/secure", destination: "/services/cybersecurity", permanent: true },
      { source: "/domains", destination: "/services", permanent: true },
      { source: "/insights", destination: "/services", permanent: true },
      { source: "/blog", destination: "/services", permanent: true },
      { source: "/case-studies", destination: "/about", permanent: true },
      { source: "/portfolios/:path*", destination: "/about", permanent: true },
      { source: "/tools/:path*", destination: "/services", permanent: true },
      { source: "/:legacy(terms|faq|support|careers|success-stories|research|publications|open-source|achievements)", destination: "/about", permanent: true },
      { source: "/services-hub", destination: "/services", permanent: true },
      { source: "/services-hub/:path*", destination: "/services", permanent: true },
      { source: "/portfolio", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
