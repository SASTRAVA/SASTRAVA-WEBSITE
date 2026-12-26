import Link from "next/link";
import Image from "next/image";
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
          <nav aria-label="SASTRAVA social profiles">
            <a href={socialProfiles.instagram}>Instagram</a>
            <a href={socialProfiles.linkedin}>LinkedIn</a>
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
