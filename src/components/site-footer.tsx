import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { socialProfiles } from "@/lib/social";

export function SiteFooter() {
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "neeraj@sastrava.com";
  const phone = process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 79815 76083";
  const address = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "Tadepalli, Andhra Pradesh, India";

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="wordmark footer-wordmark" href="/">
            <span className="brand-mark" aria-hidden="true"><Image src="/sastrava-mark.webp" alt="" width={34} height={34} /></span><span>SASTRAVA</span>
          </Link>
          <p>Learning, technology, growth, and creative services for what comes next.</p>
          <nav className="footer-socials" aria-label="SASTRAVA social profiles">
            <a className="social-icon social-icon-instagram" href={socialProfiles.instagram} aria-label="SASTRAVA on Instagram" title="Instagram">
              <Instagram size={22} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="social-icon social-icon-linkedin" href={socialProfiles.linkedin} aria-label="SASTRAVA on LinkedIn" title="LinkedIn">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M5.1 8.4H1.5V22h3.6V8.4ZM3.3 2a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM22.5 13.8c0-3.7-2-5.7-5-5.7-2.1 0-3.3 1.1-3.9 2.1V8.4H10V22h3.6v-7.6c0-2 1-3.1 2.6-3.1s2.5 1.1 2.5 3.1V22h3.8v-8.2Z" />
              </svg>
            </a>
          </nav>
        </div>
        <div>
          <h2 className="footer-heading">Explore</h2>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h2 className="footer-heading">Get in touch</h2>
          {email ? <a href={`mailto:${email}`}>{email}</a> : <span>Official email to be provided</span>}
          {phone ? <a href={`tel:${phone}`}>{phone}</a> : <span>Contact number to be provided</span>}
          {address ? <span>{address}</span> : <span>Address to be provided</span>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SASTRAVA</span>
        <Link href="/privacy">Privacy notice</Link>
      </div>
    </footer>
  );
}
