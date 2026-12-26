import type { Metadata } from "next";

export const siteUrl = "https://sastrava.com";
export const gaMeasurementId = "G-744LFGFCXQ";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      type: "website",
      url: `${siteUrl}${path}`,
      siteName: "SASTRAVA",
      title,
      description,
      images: [{ url: `${siteUrl}/home/05-sastrava-logo.png`, alt: "SASTRAVA logo" }],
    },
    twitter: { card: "summary", title, description, images: [`${siteUrl}/home/05-sastrava-logo.png`] },
  };
}
