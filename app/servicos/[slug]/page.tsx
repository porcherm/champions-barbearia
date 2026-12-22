import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "../../../config/business";
import { offers } from "../../../data/offers";
import { seo } from "../../../lib/seo";
import { ContactButton } from "../../../components/Contact";
import { OfferIcon, OfferCard } from "../../../components/Offers";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return offers.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const offer = offers.find((item) => item.slug === slug);
  return offer
    ? seo(`/${business.route}/${slug}`, offer.name, offer.description)
    : {};
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const offer = offers.find((item) => item.slug === slug);
  if (!offer) notFound();
  return (
    <section className="section wrap">
      <Link href={"/" + business.route} className="text-link">
        Voltar para {business.listing.toLowerCase()}
      </Link>
      <div className="detail">
        <div className="detail-symbol">
          <OfferIcon name={offer.icon} />
          <span>{offer.category}</span>
        </div>
        <div>
          <h1>{offer.name}</h1>
          <p className="lead">{offer.description}</p>
          <p>
            Valor e disponibilidade sob consulta. Nenhum pedido ou agendamento é
            concluído neste site.
          </p>
          <ContactButton subject={offer.name}>
            Consultar {offer.name.toLowerCase()}
          </ContactButton>
        </div>
      </div>
      <h2>Outras opções</h2>
      <div className="offer-grid">
        {offers
          .filter((item) => item.slug !== slug)
          .map((item) => (
            <OfferCard key={item.slug} offer={item} />
          ))}
      </div>
    </section>
  );
}
