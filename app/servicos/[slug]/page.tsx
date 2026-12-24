import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "../../../config/business";
import { offers } from "../../../data/offers";
import { seo } from "../../../lib/seo";
import { ContactButton } from "../../../components/Contact";
import { OfferCard } from "../../../components/Offers";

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
        <h1>{offer.name}</h1>
        <p className="lead">{offer.description}</p>
        <p>
          O valor é informado pela equipe, junto com os horários livres. Este
          site não faz reservas.
        </p>
        <ContactButton subject={offer.name.toLowerCase()}>
          Consultar {offer.name.toLowerCase()}
        </ContactButton>
      </div>
      <h2>Outros serviços</h2>
      <div className="card-grid">
        {offers
          .filter((item) => item.slug !== slug)
          .map((item) => (
            <OfferCard key={item.slug} offer={item} />
          ))}
      </div>
    </section>
  );
}
