import Link from "next/link";
import { Baby, Scissors } from "lucide-react";
import { business } from "../config/business";
import type { Offer } from "../data/offers";
import { ContactButton } from "./Contact";
import { Card } from "./ui/Card";

function Razor() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12.5 11.5 20.5 3.5 22 9 15.5 14.5Z" />
      <path d="M14 13 5.5 21.5a1.8 1.8 0 0 1-3-3L11 10" />
      <circle cx="13" cy="12" r="0.6" />
    </svg>
  );
}

export function OfferIcon({ name }: { name: Offer["icon"] }) {
  if (name === "navalha") return <Razor />;
  const Icon = name === "crianca" ? Baby : Scissors;
  return <Icon aria-hidden="true" size={28} strokeWidth={1.65} />;
}

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <Card as="article">
      <span className="card-icon">
        <OfferIcon name={offer.icon} />
      </span>
      <h3>{offer.name}</h3>
      <p>{offer.description}</p>
      <div className="card-actions">
        <ContactButton subject={offer.name.toLowerCase()}>
          Consultar
          <span className="sr-only"> {offer.name.toLowerCase()}</span>
        </ContactButton>
        <Link className="text-link" href={`/${business.route}/${offer.slug}`}>
          Ver detalhes
          <span className="sr-only"> de {offer.name.toLowerCase()}</span>
        </Link>
      </div>
    </Card>
  );
}
