/** Dados comerciais centralizados. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");

export type OpeningHours = {
  /** Texto exibido, ex.: "Segunda a sexta" */
  label: string;
  /** Dias no padrão Schema.org, ex.: ["Monday", "Tuesday"] */
  days: string[];
  opens: string;
  closes: string;
};

export const business = {
  name: "Barbearia Champions",
  brand: "Champions",
  label: "Barbearia",
  mark: "CH",
  tagline: "Seu estilo entra em campo",
  headline: "Corte e barba em Cachoeirinha",
  subtitle:
    "Corte masculino, corte infantil e barba na Vila Imbuí. Fale com a equipe, confirme o valor e combine o seu horário.",
  intro:
    "A Barbearia Champions fica na Vila Imbuí, em Cachoeirinha, e atende corte masculino, corte infantil e barba.",
  cta: "Consultar horário",
  listing: "Serviços",
  route: "servicos",

  /** false enquanto o WhatsApp não for confirmado: os CTAs fazem ligação. */
  whatsapp: false,
  number: "555123128202",
  phone: "(51) 2312-8202",
  /** As fontes divergem (finais 8202 e 6449). Só vai ao Schema.org quando for true. */
  phoneConfirmed: false,
  instagram: "",

  address: "Av. General Flores da Cunha, 1455, loja 02",
  district: "Vila Imbuí",
  city: "Cachoeirinha",
  state: "RS",
  hours: [] as OpeningHours[],

  photo:
    "Barbeiro de avental de couro passa a máquina no cabelo de um cliente, em um salão azul-marinho.",
  strengths: [
    [
      "Adulto e criança",
      "Corte masculino e infantil no mesmo endereço, para resolver o cabelo da família em uma visita.",
    ],
    [
      "Na Flores da Cunha",
      "Loja 02 do número 1455, na Vila Imbuí. A rota abre no Google Maps.",
    ],
  ] as [string, string][],
  steps: [
    [
      "Escolha o serviço",
      "Corte, barba ou corte infantil. Se tiver uma foto de referência, separe.",
    ],
    ["Fale com a equipe", "Confirme o valor e veja qual horário está livre."],
    [
      "Venha para a cadeira",
      "Mostre a referência ao barbeiro e combine o acabamento.",
    ],
  ] as [string, string][],
  faqs: [
    [
      "Qual é o horário de atendimento?",
      "Confirme com a equipe antes de sair de casa. O horário será publicado aqui assim que a barbearia informar.",
    ],
    [
      "Como faço para agendar?",
      "Entre em contato e combine o horário com a equipe. Este site não faz reservas.",
    ],
    [
      "Quanto custa?",
      "O valor depende do serviço. Pergunte à equipe antes de marcar.",
    ],
    [
      "Vocês atendem crianças?",
      "O corte infantil está entre os serviços. Informe a idade da criança no contato para a equipe orientar você.",
    ],
    [
      "Quais formas de pagamento são aceitas?",
      "Consulte a equipe ao combinar o horário. As opções serão publicadas aqui assim que forem confirmadas.",
    ],
  ] as [string, string][],
};

const mapQuery = encodeURIComponent(
  `${business.name}, ${business.address}, ${business.city}, ${business.state}, Brasil`,
);
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

/** Páginas do site (sitemap e rodapé). */
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
  ["/privacidade", "Política de privacidade"],
];
