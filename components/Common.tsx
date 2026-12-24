import Link from "next/link";
import { Camera, MapPin, Phone, Plus } from "lucide-react";
import { business, demo, mapUrl } from "../config/business";
import { formMode } from "../config/integrations";
import { gallery } from "../data/gallery";
import { offers } from "../data/offers";
import { testimonials } from "../data/testimonials";
import { ContactButton, External } from "./Contact";
import ContactForm from "./ContactForm";
import Gallery from "./Gallery";
import MapEmbed from "./MapEmbed";
import { OfferCard } from "./Offers";
import { ButtonLink } from "./ui/Button";
import { Card, Placeholder } from "./ui/Card";
import { Section } from "./ui/Section";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const place = `${business.district}, ${business.city}/${business.state}`;

export function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="brand-mark" aria-hidden="true">
        {business.mark}
      </span>
      <span>
        <strong>{business.brand}</strong>
        <small>{business.label}</small>
      </span>
    </Link>
  );
}

export function Photo() {
  const sources = (type: string) =>
    [384, 512]
      .map((width) => `${base}/images/hero-${width}.${type} ${width}w`)
      .join(", ");
  const sizes = "(max-width: 767px) 92vw, 500px";
  return (
    <figure>
      <div className="photo-frame">
        <picture className="photo">
          <source type="image/avif" srcSet={sources("avif")} sizes={sizes} />
          <source type="image/webp" srcSet={sources("webp")} sizes={sizes} />
          <img
            src={`${base}/images/hero-512.webp`}
            alt={business.photo}
            width={512}
            height={512}
            fetchPriority="high"
          />
        </picture>
      </div>
      <figcaption className="photo-note">
        Imagem ilustrativa: não retrata a barbearia.
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="hero on-dark">
      <div className="wrap hero-inner">
        <div>
          <p className="hero-tagline">{business.tagline}</p>
          <h1>{business.headline}</h1>
          <p className="hero-description">{business.subtitle}</p>
          <div className="actions">
            <ContactButton>{business.cta}</ContactButton>
            <ButtonLink href="/#servicos" variant="secondary">
              Ver serviços
            </ButtonLink>
          </div>
          <p className="location-line">
            <MapPin size={18} aria-hidden="true" />
            {business.address}
          </p>
        </div>
        <Photo />
      </div>
    </section>
  );
}

export function Services() {
  return (
    <Section
      id="servicos"
      title="Escolha o seu atendimento"
      description="Valores e horários são confirmados direto com a equipe."
    >
      <div className="card-grid">
        {offers.map((offer) => (
          <OfferCard key={offer.slug} offer={offer} />
        ))}
      </div>
    </Section>
  );
}

export function Strengths() {
  return (
    <Section
      id="diferenciais"
      className="strengths"
      title={`Por que a ${business.brand}`}
    >
      <div className="strength-list">
        {business.strengths.map(([name, text]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
        {demo && (
          <Placeholder label="Diferencial a confirmar">
            Espaço para um ponto forte informado pela barbearia, como tempo de
            experiência ou formas de pagamento.
          </Placeholder>
        )}
      </div>
    </Section>
  );
}

export function Steps() {
  return (
    <Section id="como-funciona" className="on-dark" title="Como funciona">
      <ol className="steps">
        {business.steps.map(([name, text], index) => (
          <li key={name}>
            <span className="step-number" aria-hidden="true">
              {index + 1}
            </span>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function GallerySection() {
  if (!gallery.length) return null;
  return (
    <Section
      id="galeria"
      title="Galeria"
      description={
        gallery.some((item) => item.placeholder)
          ? "Artes provisórias. As fotos reais entram depois da autorização da barbearia."
          : "Toque em uma foto para ampliar."
      }
    >
      <Gallery />
    </Section>
  );
}

export function Testimonials() {
  if (!testimonials.length && !demo) return null;
  return (
    <Section
      id="depoimentos"
      className="section-alt"
      title="Quem já sentou na cadeira"
    >
      <div className="card-grid">
        {testimonials.map((item) => (
          <Card as="figure" className="testimonial" key={item.author}>
            <blockquote>{item.quote}</blockquote>
            <figcaption>{item.author}</figcaption>
          </Card>
        ))}
        {!testimonials.length &&
          [1, 2, 3].map((position) => (
            <Placeholder key={position} label="Depoimento a inserir">
              Texto real de um cliente, publicado com nome e autorização.
            </Placeholder>
          ))}
      </div>
    </Section>
  );
}

export function FAQ() {
  return (
    <Section
      id="duvidas"
      title="Perguntas frequentes"
      innerClassName="faq-grid"
    >
      <div className="faq-list">
        {business.faqs.map(([question, answer]) => (
          <details key={question} name="duvidas">
            <summary>
              {question}
              <Plus size={22} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function PhoneNumber() {
  return (
    <>
      {business.phone}
      {!business.phoneConfirmed && " (a confirmar)"}
    </>
  );
}

export function Channels() {
  return (
    <div className="channels">
      {business.whatsapp && <ContactButton className="bare" />}
      <External href={"tel:+" + business.number} className="bare">
        <Phone size={18} aria-hidden="true" />
        <span>
          <PhoneNumber />
        </span>
      </External>
      {business.instagram && (
        <External href={business.instagram} className="bare">
          <Camera size={18} aria-hidden="true" />
          Instagram
        </External>
      )}
    </div>
  );
}

function Hours() {
  if (!business.hours.length)
    return <p className="muted">A confirmar. Consulte antes de sair.</p>;
  return (
    <ul>
      {business.hours.map((item) => (
        <li key={item.label}>
          {item.label}: {item.opens} às {item.closes}
        </li>
      ))}
    </ul>
  );
}

function ContactContent() {
  return (
    <div className="contact-grid">
      {formMode !== "indisponivel" && <ContactForm />}
      <div className="contact-info">
        <div>
          <h3>Telefone</h3>
          <Channels />
        </div>
        <div>
          <h3>Horário</h3>
          <Hours />
        </div>
        <div>
          <h3>Endereço</h3>
          <p>
            {business.address}
            <br />
            {place}
          </p>
          <External href={mapUrl} className="text-link">
            Ver rota no Google Maps
          </External>
        </div>
        <MapEmbed />
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <Section
      id="contato"
      className="section-alt"
      title="Fale com a barbearia"
      description="Diga o serviço e o melhor dia para você."
    >
      <ContactContent />
    </Section>
  );
}

export function DemoNotice() {
  return demo ? (
    <p className="demo-notice">
      Demonstração não oficial. Conteúdo e marca provisórios, sem reservas nem
      vendas.
    </p>
  ) : null;
}
