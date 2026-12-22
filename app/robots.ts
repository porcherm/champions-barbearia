import { demo, domain } from "../config/business";

export const dynamic = "force-static";

export default function robots() {
  if (demo) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: domain + "/sitemap.xml",
  };
}
