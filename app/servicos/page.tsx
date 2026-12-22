import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import OfferBrowser from "../../components/OfferBrowser";

export const metadata = seo(
  "/" + business.route,
  business.listing,
  business.subtitle,
);

export default function Listing() {
  return (
    <section className="section wrap">
      <p className="eyebrow">{business.label}</p>
      <h1>{business.listing}</h1>
      <p className="lead">
        Explore as opções e consulte o estabelecimento para confirmar os
        detalhes e valores.
      </p>
      <OfferBrowser />
    </section>
  );
}
