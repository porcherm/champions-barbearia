import { business } from "../config/business";

export function contactUrl(subject = "atendimento"): string {
  if (!business.whatsapp) return "tel:+" + business.number;
  const message = `Olá! Gostaria de consultar ${subject} na ${business.name}. Poderiam confirmar disponibilidade e valores?`;
  return `https://wa.me/${business.number}?text=${encodeURIComponent(message)}`;
}
