import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Camera, Phone, CheckCircle2 } from "lucide-react";
import { business, demo, mapUrl } from "../config/business";
import { ContactButton, External } from "./Contact";
import { offers } from "../data/offers";
import { OfferCard } from "./Offers";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={business.name + " - Início"}>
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

export function Photo({ className = "" }: { className?: string }) {
  return (
    <figure className={"photo " + className}>
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hero.webp`}
        alt={business.photo}
        width={512}
        height={512}
        priority
        sizes="(max-width: 768px) 92vw, 48vw"
      />
      <figcaption>
        Imagem ilustrativa · não retrata o estabelecimento
      </figcaption>
    </figure>
  );
}

export function Heading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function HeroCopy({
  eyebrow,
  className = "",
}: {
  eyebrow?: string;
  className?: string;
}) {
  return (
    <div className={"hero-copy " + className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{business.headline}</h1>
      <p className="hero-description">{business.subtitle}</p>
      <div className="actions">
        <ContactButton subject="atendimento">{business.cta}</ContactButton>
        <Link href={"/" + business.route} className="btn btn-secondary">
          Conhecer {business.listing.toLowerCase()}
        </Link>
      </div>
      <p className="location-line">
        <MapPin size={17} aria-hidden="true" />
        {business.district} · Cachoeirinha/RS
      </p>
    </div>
  );
}

export function OfferGrid({ title = business.listing }: { title?: string }) {
  return (
    <section className="section wrap" id="servicos">
      <Heading
        title={title}
        description="Confira as opções e consulte disponibilidade e valores."
      />
      <div className="offer-grid">
        {offers.map((offer) => (
          <OfferCard key={offer.slug} offer={offer} />
        ))}
      </div>
    </section>
  );
}

export function Steps({ title = "Como funciona" }: { title?: string }) {
  return (
    <section className="section process">
      <div className="wrap">
        <Heading title={title} />
        <ol className="steps">
          {business.steps.map(([name, text]) => (
            <li key={name}>
              <span className="step-icon">
                <CheckCircle2 size={23} aria-hidden="true" />
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Features({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <section className={"features " + className}>
      <div className="wrap feature-inner">
        {title && <h2>{title}</h2>}
        <div className="feature-grid">
          {business.features.map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="section wrap faq">
      <Heading title="Perguntas frequentes" />
      <div className="faq-list">
        {business.faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Location() {
  return (
    <div className="location">
      <h3>Onde estamos</h3>
      <p>
        <MapPin size={21} aria-hidden="true" />
        <span>
          {business.address}
          <br />
          {business.district} — Cachoeirinha/RS
        </span>
      </p>
      <p>
        <Clock size={20} aria-hidden="true" /> Consulte o horário de
        atendimento.
      </p>
      {mapUrl ? (
        <External className="btn btn-secondary" href={mapUrl}>
          Como chegar
        </External>
      ) : (
        <p className="muted">Confirme o endereço exato antes de sair.</p>
      )}
    </div>
  );
}

export function ContactPanel() {
  return (
    <section className="section contact-panel">
      <div className="wrap contact-grid">
        <div>
          <h2>Vamos conversar?</h2>
          <p>{business.intro}</p>
          <div className="actions">
            <ContactButton>{business.cta}</ContactButton>
            <Link className="btn btn-secondary" href="/contato">
              Ver contato
            </Link>
          </div>
        </div>
        <Location />
      </div>
    </section>
  );
}

export function Channels() {
  return (
    <div className="channels">
      <h3>Contato</h3>
      <ContactButton className="bare" />
      <External href={"tel:+" + business.phoneNumber} className="bare">
        <Phone size={17} aria-hidden="true" />
        {business.phone}
      </External>
      {business.social && (
        <External href={business.social} className="bare">
          <Camera size={17} aria-hidden="true" />
          {business.socialLabel}
        </External>
      )}
    </div>
  );
}

export function DemoNotice() {
  return demo ? (
    <p className="demo-notice">
      Demonstração não oficial · conteúdo e marca provisórios · nenhuma reserva
      ou venda realizada.
    </p>
  ) : null;
}
