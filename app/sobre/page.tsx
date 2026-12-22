import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import { Photo, Features, ContactPanel } from "../../components/Common";

export const metadata = seo("/sobre", "Sobre", business.intro);

export default function About() {
  return (
    <>
      <section className="wrap section about-grid">
        <div>
          <p className="eyebrow">Sobre</p>
          <h1>{business.name}</h1>
          <p className="lead">{business.intro}</p>
          <p>
            Conheça as opções disponíveis e converse diretamente com o
            estabelecimento antes de reservar ou comprar.
          </p>
        </div>
        <Photo />
      </section>
      <Features title="O que você encontra" />
      <ContactPanel />
    </>
  );
}
