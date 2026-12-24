import { analyticsEnabled, gaId } from "../config/integrations";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<`ga-disable-${string}`, boolean | undefined>;

const analyticsWindow = () => window as unknown as AnalyticsWindow;

/** Só é chamada depois do aceite no aviso de cookies. */
export function enableAnalytics() {
  if (!analyticsEnabled) return;
  const w = analyticsWindow();
  w[`ga-disable-${gaId}`] = false;
  if (w.gtag) return;
  const layer = (w.dataLayer = w.dataLayer ?? []);
  w.gtag = function gtag() {
    // O gtag.js exige o objeto arguments, não um array.
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", gaId);
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + gaId;
  document.head.append(script);
}

export function disableAnalytics() {
  if (!analyticsEnabled) return;
  analyticsWindow()[`ga-disable-${gaId}`] = true;
  const host = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const scope of ["", `; domain=${host}`, `; domain=.${host}`])
      document.cookie = `${name}=; path=/; max-age=0${scope}`;
  }
}

export function track(
  event: "clique_whatsapp" | "clique_telefone" | "envio_formulario",
) {
  if (!analyticsEnabled) return;
  const w = analyticsWindow();
  if (!w[`ga-disable-${gaId}`]) w.gtag?.("event", event);
}
