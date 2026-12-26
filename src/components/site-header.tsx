import Link from "next/link";
import Image from "next/image";
import { SignOutButton } from "@/components/sign-out-button";
import { getPublicPageSession } from "@/lib/public-page-session";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

export async function SiteHeader() {
  const previewMode = !process.env.DATABASE_URL;
  const session = await getPublicPageSession();
  const dashboardPath = session?.user?.role === "ADMIN" ? "/admin" : "/dashboard";

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label="SASTRAVA home">
            <span className="brand-mark" aria-hidden="true"><Image src="/sastrava-mark.webp" alt="" width={34} height={34} /></span>
            <span>SASTRAVA</span>
          </Link>
          <nav className="primary-nav" aria-label="Main navigation">
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <div className="header-actions">
            {session?.user?.id ? (
              <>
                <Link className="button button-small button-outline" href={dashboardPath}>Dashboard</Link>
                <SignOutButton />
              </>
            ) : !previewMode && process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? (
              <>
                <Link className="text-link" href="/signup">Sign Up</Link>
                <Link className="button button-small button-dark" href="/login">Login</Link>
              </>
            ) : <Link className="button button-small button-dark" href="/contact">Get in touch</Link>}
          </div>
        </div>
      </header>
    </>
  );
}
