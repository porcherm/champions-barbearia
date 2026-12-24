import type { Metadata } from "next";
import { business, demo, domain } from "../config/business";

export function seo(
  path: string,
  title: string,
  description: string,
): Metadata {
  const fullTitle = `${title} | ${business.name}`;
  return {
    title: fullTitle,
    description,
    robots: { index: !demo, follow: !demo },
    ...(domain && !demo
      ? {
          metadataBase: new URL(domain),
          alternates: { canonical: path },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      locale: "pt_BR",
      type: "website",
      siteName: business.name,
      ...(domain && !demo
        ? {
            url: path,
            images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
          }
        : {}),
    },
  };
}
