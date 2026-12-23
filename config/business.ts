/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Barbearia Champions",
  brand: "Champions",
  label: "Barbearia",
  theme: "champions",
  headline: "Seu estilo entra em campo.",
  subtitle:
    "Cortes, barba e atendimento infantil na Vila Imbuí. Escolha sua referência e consulte a disponibilidade com a equipe.",
  cta: "Montar meu próximo corte",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 2312-8202 (a confirmar)",
  number: "555123128202",
  whatsapp: false,
  address: "Av. General Flores da Cunha, 1455, loja 02",
  district: "Vila Imbuí",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Barbearia em Cachoeirinha com atendimento de corte masculino e infantil mencionado nas fontes comerciais. A proposta complementa a plataforma de agendamento, sem substituí-la.",
  photo: "Barbearia conceitual com cadeira de corte e tons azul e ocre.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Cabelo", "Consulte estilos de corte."],
    ["Corte infantil", "Confirme condições de atendimento."],
    ["Agenda", "A reserva é confirmada pelo estabelecimento."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "CH",
  phoneNumber: "555123128202",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
