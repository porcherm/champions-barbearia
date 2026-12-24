type Channel = { whatsapp: boolean; number: string; name: string };

/** Link do canal principal. A mensagem do WhatsApp já vai preenchida. */
export function contactUrl(channel: Channel, subject = "um horário"): string {
  if (!channel.whatsapp) return "tel:+" + channel.number;
  const message = `Olá! Vim pelo site da ${channel.name} e gostaria de consultar ${subject}. Qual é o valor e quais horários estão livres?`;
  return `https://wa.me/${channel.number}?text=${encodeURIComponent(message)}`;
}
