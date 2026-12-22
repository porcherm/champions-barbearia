import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  Features,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import OfferBrowser from "../components/OfferBrowser";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero champions-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Barbearia Champions" />
          <Photo />
        </div>
      </section>
      <Features className="champions-strip" />
      <section className="wrap section">
        <Heading
          title="Escolha o seu próximo atendimento"
          description="Explore os serviços e consulte a equipe."
        />
        <OfferBrowser />
      </section>
      <Steps title="Seu próximo corte" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
