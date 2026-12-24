import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import { Photo, Services, Strengths } from "../../components/Common";
import { ContactButton } from "../../components/Contact";

export const metadata = seo("/sobre", "Sobre", business.intro);

export default function About() {
  return (
    <>
      <section className="section on-dark">
        <div className="wrap about-grid">
          <div className="stack">
            <h1>{business.name}</h1>
            <p className="lead">{business.intro}</p>
            <ContactButton>{business.cta}</ContactButton>
          </div>
          <Photo />
        </div>
      </section>
      <Strengths />
      <Services />
    </>
  );
}
