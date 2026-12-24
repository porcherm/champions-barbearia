export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: "tesoura" | "crianca" | "navalha";
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não uma agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "corte-masculino",
    name: "Corte masculino",
    category: "Cabelo",
    description:
      "Leve a foto do corte que você quer e combine comprimento e acabamento direto com o barbeiro.",
    icon: "tesoura",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "corte-infantil",
    name: "Corte infantil",
    category: "Cabelo",
    description:
      "Cabelo da criança em dia, com hora combinada antes para você se organizar.",
    icon: "crianca",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "barba",
    name: "Barba",
    category: "Barba",
    description:
      "Contorno e volume do jeito que você usa. Pergunte se dá para fazer junto com o corte.",
    icon: "navalha",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
