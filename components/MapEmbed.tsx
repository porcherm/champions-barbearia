"use client";

import { useState } from "react";
import { business, mapEmbedUrl } from "../config/business";
import { Button } from "./ui/Button";

/** O mapa só carrega a pedido: evita cookies do Google e pesa menos na abertura. */
export default function MapEmbed() {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <div className="map map--loaded">
        <iframe
          src={mapEmbedUrl}
          title={`Mapa com a localização da ${business.name}`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="map on-dark">
      <Button onClick={() => setOpen(true)}>Carregar mapa</Button>
      <p>Ao carregar, o Google pode usar cookies.</p>
    </div>
  );
}
