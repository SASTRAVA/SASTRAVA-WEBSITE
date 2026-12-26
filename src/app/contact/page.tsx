import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata("/contact", "Contact SASTRAVA | Tadepalli", "Contact SASTRAVA in Tadepalli about consulting, AI automation, software, cybersecurity, marketing or digital learning. Email neeraj@sastrava.com.");

export default async function ContactRoute({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return <ContactPage initialService={service?.slice(0, 120) ?? ""} />;
}
