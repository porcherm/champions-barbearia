import { business, demo, domain, links } from "../config/business";
import { offers } from "../data/offers";

export const dynamic = "force-static";

export default function sitemap() {
  if (demo || !domain) return [];
  const paths = [
    ...links.map(([path]) => path),
    ...offers.map((offer) => `/${business.route}/${offer.slug}`),
  ];
  return paths.map((path) => ({ url: domain + path }));
}
