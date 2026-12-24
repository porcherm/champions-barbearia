import { demo } from "./business";

/** Valores públicos por natureza: ficam visíveis no navegador. */
export const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";
export const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";

/** simulado: nada sai do navegador. indisponivel: versão oficial sem chave. */
export const formMode: "simulado" | "ativo" | "indisponivel" = demo
  ? "simulado"
  : web3formsKey
    ? "ativo"
    : "indisponivel";

export const analyticsEnabled = !demo && /^G-[A-Z0-9]+$/.test(gaId);
