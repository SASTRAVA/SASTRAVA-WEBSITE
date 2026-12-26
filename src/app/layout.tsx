import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { gaMeasurementId } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sastrava.com"),
  title: {
    default: "SASTRAVA | Learning, Technology & Creative Services",
    template: "%s | SASTRAVA",
  },
  description: "SASTRAVA provides business consulting, AI automation, software, cybersecurity, digital marketing and learning services from Tadepalli, India.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <SiteFooter />
        <AnalyticsConsent measurementId={gaMeasurementId} />
      </body>
    </html>
  );
}
