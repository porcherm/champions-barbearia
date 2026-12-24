export type Consent = "aceito" | "recusado" | "pendente";

const KEY = "champions-cookies";
const listeners = new Set<() => void>();
// Cobre navegadores que bloqueiam o localStorage.
let memory: Consent = "pendente";

export function readConsent(): Consent {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "aceito" || saved === "recusado" ? saved : memory;
  } catch {
    return memory;
  }
}

export function saveConsent(value: Consent) {
  memory = value;
  try {
    if (value === "pendente") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {}
  listeners.forEach((notify) => notify());
}

export function subscribeConsent(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}
