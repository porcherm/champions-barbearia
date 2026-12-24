export type FormValues = { nome: string; telefone: string; mensagem: string };
export type FormErrors = Partial<Record<keyof FormValues, string>>;

const digits = (value: string) => value.replace(/\D/g, "");

/** Formata enquanto a pessoa digita: (51) 99999-9999 ou (51) 3333-4444. */
export function formatPhone(value: string): string {
  let n = digits(value);
  if (n.length > 11 && n.startsWith("55")) n = n.slice(2);
  n = n.slice(0, 11);
  if (n.length <= 2) return n;
  const split = n.length > 10 ? 7 : 6;
  const tail = n.slice(split);
  return `(${n.slice(0, 2)}) ${n.slice(2, split)}${tail ? "-" + tail : ""}`;
}

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.nome.trim().length < 2) errors.nome = "Informe o seu nome.";
  if (!/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(digits(values.telefone)))
    errors.telefone = "Informe um telefone com DDD, como (51) 99999-9999.";
  if (values.mensagem.trim().length < 5)
    errors.mensagem = "Escreva o que você quer consultar.";
  return errors;
}
