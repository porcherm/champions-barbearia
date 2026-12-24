import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import OfferBrowser from "../../components/OfferBrowser";

export const metadata = seo(
  "/" + business.route,
  `${business.listing} em ${business.city}`,
  business.subtitle,
);

export default function Listing() {
  return (
    <section className="section wrap">
      <h1>{business.listing}</h1>
      <p className="lead">
        Escolha o atendimento e confirme valor e horário com a equipe.
      </p>
      <h2 className="sr-only">Lista de serviços</h2>
      <OfferBrowser />
    </section>
  );
}
