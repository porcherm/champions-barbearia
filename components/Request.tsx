"use client";

import { useState } from "react";
import { offers } from "../data/offers";
import { business } from "../config/business";
import { ContactButton } from "./Contact";

export default function Request() {
  const [subject, setSubject] = useState("");
  return (
    <section className="request-box">
      <h2>O que você gostaria de consultar?</h2>
      <p>
        Escolha uma opção. O atendimento confirmará agenda, valores e condições.
      </p>
      <label htmlFor="request-option">Serviço ou produto</label>
      <select
        id="request-option"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
      >
        <option value="">Atendimento geral</option>
        {offers.map((offer) => (
          <option key={offer.slug} value={offer.name}>
            {offer.name}
          </option>
        ))}
      </select>
      <ContactButton subject={subject || "atendimento"}>
        {business.whatsapp ? "Continuar no WhatsApp" : "Ligar para consultar"}
      </ContactButton>
      <small>Nenhuma solicitação é registrada neste website.</small>
    </section>
  );
}
