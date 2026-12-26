import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { pageMetadata } from "@/lib/seo";
import { readAttribution } from "@/lib/campaign-attribution";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata("/contact", "Contact SASTRAVA | Tadepalli", "Contact SASTRAVA in Tadepalli about consulting, AI automation, software, cybersecurity, marketing or digital learning. Email neeraj@sastrava.com.");

export default async function ContactRoute({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <ContactPage initialService={typeof params.service === "string" ? params.service.slice(0, 120) : ""} attribution={readAttribution(params)} />;
}
