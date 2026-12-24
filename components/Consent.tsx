"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { analyticsEnabled } from "../config/integrations";
import { disableAnalytics, enableAnalytics } from "../lib/analytics";
import { readConsent, saveConsent, subscribeConsent } from "../lib/consent";
import { Button } from "./ui/Button";

/** Sem analytics configurado não há cookies a consentir, e o aviso não aparece. */
export function ConsentBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null,
  );
  useEffect(() => {
    if (consent === "aceito") enableAnalytics();
    else if (consent) disableAnalytics();
  }, [consent]);

  if (!analyticsEnabled || consent !== "pendente") return null;
  return (
    <section className="consent on-dark" aria-label="Aviso de cookies">
      <div className="wrap">
        <p>
          Com a sua permissão, usamos cookies do Google Analytics para medir as
          visitas. O site funciona igual se você recusar.{" "}
          <Link href="/privacidade">Saiba mais</Link>
        </p>
        <div className="actions">
          <Button variant="secondary" onClick={() => saveConsent("recusado")}>
            Recusar
          </Button>
          <Button variant="secondary" onClick={() => saveConsent("aceito")}>
            Aceitar
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ConsentReset() {
  if (!analyticsEnabled) return null;
  return (
    <button
      type="button"
      className="bare"
      onClick={() => saveConsent("pendente")}
    >
      Preferências de cookies
    </button>
  );
}
