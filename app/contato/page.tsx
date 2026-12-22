import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import { FAQ, Channels, Location } from "../../components/Common";
import Request from "../../components/Request";

export const metadata = seo(
  "/contato",
  "Contato",
  "Localização e canais comerciais de " + business.name,
);

export default function Contact() {
  return (
    <>
      <section className="section wrap">
        <p className="eyebrow">Contato</p>
        <h1>Fale com {business.brand}</h1>
        <p className="lead">
          Consulte horários, disponibilidade e valores antes de visitar.
        </p>
        <div className="contact-content">
          <Request />
          <div className="contact-card">
            <Channels />
            <Location />
          </div>
        </div>
      </section>
      <FAQ />
    </>
  );
}
