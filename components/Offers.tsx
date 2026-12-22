import Link from "next/link";
import {
  Bath,
  Scissors,
  Ruler,
  CalendarDays,
  ShoppingBag,
  Package,
  Truck,
  Cat,
  CarFront,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { business } from "../config/business";
import type { Offer } from "../data/offers";
import { ContactButton } from "./Contact";

const icons: Record<string, LucideIcon> = {
  Bath,
  Scissors,
  Ruler,
  CalendarDays,
  ShoppingBag,
  Package,
  Truck,
  Cat,
  CarFront,
  Stethoscope,
};

export function OfferIcon({ name }: { name: string }) {
  const Icon = icons[name] ?? CalendarDays;
  return <Icon aria-hidden="true" size={28} strokeWidth={1.65} />;
}

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="offer-card">
      <span className="offer-icon">
        <OfferIcon name={offer.icon} />
      </span>
      <span className="tag">{offer.category}</span>
      <h3>{offer.name}</h3>
      <p>{offer.description}</p>
      <div className="offer-actions">
        <Link className="text-link" href={`/${business.route}/${offer.slug}`}>
          Ver detalhes
        </Link>
        <ContactButton className="btn btn-secondary" subject={offer.name}>
          Consultar
        </ContactButton>
      </div>
    </article>
  );
}
