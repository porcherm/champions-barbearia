"use client";

import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { business, demo } from "../config/business";
import { track } from "../lib/analytics";
import { contactUrl } from "../lib/contact";

type ExternalProps = {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
};

function trackContact(href: string) {
  if (href.startsWith("tel:")) track("clique_telefone");
  else if (href.startsWith("https://wa.me/")) track("clique_whatsapp");
}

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
              "Este site é uma demonstração não oficial. Quer abrir o canal real da barbearia? Nada será enviado automaticamente.",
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
      onClick={() => trackContact(href)}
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
    ? "Chamar no WhatsApp"
    : "Ligar para a barbearia";
  return (
    <External
      href={contactUrl(business, subject)}
      className={className}
      label={iconOnly ? label : undefined}
    >
      <Icon size={iconOnly ? 24 : 20} aria-hidden="true" />
      {!iconOnly && (children ?? label)}
    </External>
  );
}
