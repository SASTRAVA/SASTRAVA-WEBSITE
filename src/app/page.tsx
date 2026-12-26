import type { Metadata } from "next";
import Link from "next/link";
import { HomeContent } from "@/components/home/HomeContent";
import { HomeExperience } from "@/components/home/HomeExperience";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { socialProfiles } from "@/lib/social";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata("/", "Business Consultant in Tadepalli | SASTRAVA", "SASTRAVA is a business consultant in Tadepalli, India, offering AI automation, software development, cybersecurity, digital marketing and digital learning.");

export default function HomePage() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "SASTRAVA",
    slogan: "Applied Knowledge & Transformation",
    url: siteUrl,
    sameAs: Object.values(socialProfiles),
    logo: `${siteUrl}/home/05-sastrava-logo.png`,
    email: "neeraj@sastrava.com",
    telephone: "+91 7981576083",
    address: { "@type": "PostalAddress", addressLocality: "Tadepalli", addressRegion: "Andhra Pradesh", addressCountry: "IN", postalCode: "522501" },
  };
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "SASTRAVA",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }} />
      <HomeExperience><HomeContent /></HomeExperience>
      <section className="section"><div className="container"><h2>Explore SASTRAVA services</h2><p>Business and technology support for founders, organizations and institutions.</p><ul className="detail-list">{[
        ["/services/cybersecurity", "Cybersecurity audits and authorized testing"],
        ["/services/software-development", "Software development and digital products"],
        ["/services/digital-marketing", "Digital marketing, SEO and brand growth"],
        ["/services/edtech", "Digital learning and technology workshops"],
        ["/services/content-media", "Content and media services"],
        ["/contact", "Discuss business consulting and AI automation"],
      ].map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div></section>
    </>
  );
}
