import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { getContactPageContent, hasLegacyContactStorage } from "@/lib/public-page-content";
import type { Attribution } from "@/lib/campaign-attribution";

export async function ContactPage({ initialService = "", attribution = {} }: { initialService?: string; attribution?: Attribution }) {
  const { previewMode, services, settings } = await getContactPageContent();
  const selectedService = services.find((service) => service.name.toLowerCase() === initialService.trim().toLowerCase());
  const email = settings.get("company_email") || process.env.NEXT_PUBLIC_COMPANY_EMAIL || "neeraj@sastrava.com";
  const phone = settings.get("company_phone") || process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 79815 76083";
  const address = settings.get("company_address") || process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "Tadepalli, Andhra Pradesh, India";
  const contactInactive = previewMode && !hasLegacyContactStorage();
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Contact us</span><h1>Tell us what you are working on.</h1><p>Share a little context and the right person can follow up. Contact details shown here are set only when official information is provided.</p></div></section>
      <section className="section"><div className="container contact-grid">
        <div><span className="eyebrow">Get in touch</span><h2>Start with a conversation.</h2><p>{contactInactive ? "Browse the enquiry form in preview. Your details will not be collected, sent, or saved." : "Choose a service or send a general enquiry. SASTRAVA will review your message and follow up."}</p>
          <div className="contact-list">
            <div className="contact-item"><Mail size={18} /><span>{email ? <a href={`mailto:${email}`}>{email}</a> : "Official email to be provided"}</span></div>
            <div className="contact-item"><Phone size={18} /><span>{phone ? <a href={`tel:${phone}`}>{phone}</a> : "Contact number to be provided"}</span></div>
            <div className="contact-item"><MapPin size={18} /><span>{address || "Address to be provided"}</span></div>
          </div>
        </div>
        <ContactForm services={services} initialService={selectedService?.name ?? ""} previewMode={contactInactive} attribution={attribution} />
      </div></section>
    </>
  );
}
