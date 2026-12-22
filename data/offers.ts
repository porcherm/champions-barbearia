export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "corte-masculino",
    name: "Corte masculino",
    category: "Cabelo",
    description: "Consulte estilos e horários de corte.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "corte-infantil",
    name: "Corte infantil",
    category: "Cabelo",
    description: "Confirme a disponibilidade para crianças.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "barba",
    name: "Barba",
    category: "Barba",
    description: "Consulte as opções de acabamento e o atendimento de barba.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
