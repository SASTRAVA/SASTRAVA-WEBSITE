import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { readAttribution } from "@/lib/campaign-attribution";
import { starterServices } from "@/lib/service-catalog";

export const metadata: Metadata = pageMetadata("/start", "Discuss Your Project | SASTRAVA", "Discuss software, AI automation, cybersecurity, digital marketing, learning or media projects with SASTRAVA in Tadepalli, India.");

export default async function StartPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const attribution = readAttribution(await searchParams);
  function enquiryLink(service?: string) {
    const params = new URLSearchParams(attribution);
    if (service) params.set("service", service);
    return `/contact${params.size ? `?${params.toString()}` : ""}`;
  }
  return (
    <>
      <section className="page-hero"><div className="container">
        <span className="eyebrow">Work with SASTRAVA</span>
        <h1>What would you like to improve?</h1>
        <p>Explore support for your business, product or institution. Choose an area to start a conversation about your goals and scope.</p>
        <Link className="button button-primary" href={enquiryLink()}>Discuss your project <ArrowRight size={17} /></Link>
      </div></section>
      <section className="section"><div className="container">
        <div className="section-heading"><span className="eyebrow">Choose a starting point</span><h2>Find the support you need.</h2></div>
        <div className="why-grid">{starterServices.map((service) => <article className="why-card" key={service.slug}>
          <span className="eyebrow">{service.category}</span><h3>{service.name}</h3><p>{service.summary}</p>
          <Link className="card-link" href={enquiryLink(service.name)}>Enquire about {service.name} <ArrowRight size={16} /></Link>
        </article>)}</div>
      </div></section>
    </>
  );
}
