"use client";

import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { business, demo } from "../config/business";
import { contactUrl } from "../lib/contact";

type ExternalProps = {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
};

export function External({ href, children, className, label }: ExternalProps) {
  if (demo) {
    return (
      <button
        type="button"
        className={className}
        aria-label={label}
        data-href={href}
        onClick={() => {
          if (
            window.confirm(
              "Esta é uma proposta demonstrativa não oficial. Deseja abrir o canal externo real? Nenhum pedido ou mensagem será enviado automaticamente.",
            )
          ) {
            if (href.startsWith("tel:")) window.location.href = href;
            else window.open(href, "_blank", "noopener,noreferrer");
          }
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <a
      aria-label={label}
      className={className}
      href={href}
      target={href.startsWith("tel:") ? undefined : "_blank"}
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function ContactButton({
  subject,
  children,
  className = "btn",
  iconOnly = false,
}: {
  subject?: string;
  children?: ReactNode;
  className?: string;
  iconOnly?: boolean;
}) {
  const Icon = business.whatsapp ? MessageCircle : Phone;
  const label = business.whatsapp
    ? "Consultar pelo WhatsApp"
    : "Ligar para consultar";
  return (
    <External
      href={contactUrl(subject)}
      className={className}
      label={iconOnly ? label : undefined}
    >
      <Icon size={20} aria-hidden="true" />
      {!iconOnly && (children ?? label)}
    </External>
  );
}
