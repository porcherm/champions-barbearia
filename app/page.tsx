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
          <HeroCopy eyebrow="Barbearia Champions · Jogo de estilo" />
          <Photo />
        </div>
      </section>
      <Features className="champions-strip" />
      <section className="champions-scoreboard" aria-label="Identidade da Champions">
        <div className="wrap champions-scoreboard-grid">
          <div className="champions-score">
            <span>01</span>
            <strong>Escolha</strong>
            <p>o visual que você quer levar para a cadeira.</p>
          </div>
          <div className="champions-score">
            <span>02</span>
            <strong>Combine</strong>
            <p>corte, barba e acabamento com a equipe.</p>
          </div>
          <div className="champions-score champions-score--accent">
            <span>03</span>
            <strong>Entre em campo</strong>
            <p>com um estilo que tenha a sua cara.</p>
          </div>
        </div>
      </section>
      <section className="wrap section champions-match">
        <div className="split-story">
          <div>
            <p className="eyebrow">Escolha sua jogada</p>
            <h2>Seu próximo corte começa pelo seu estilo.</h2>
            <p>
              Consulte corte masculino, corte infantil ou barba e combine com
              a equipe o acabamento que faz sentido para você.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Estilo</h3><p>Apresente a referência que você tem em mente.</p></div>
            <div><h3>Acabamento</h3><p>Converse sobre cabelo, barba e detalhes do corte.</p></div>
            <div><h3>Próxima rodada</h3><p>Confirme horário e valores diretamente com a barbearia.</p></div>
          </div>
        </div>
      </section>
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
