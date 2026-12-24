"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { business } from "../config/business";
import { formMode, web3formsKey } from "../config/integrations";
import { track } from "../lib/analytics";
import { formatPhone, validate } from "../lib/form";
import type { FormErrors, FormValues } from "../lib/form";
import { Button } from "./ui/Button";
import { Field } from "./ui/Field";

const EMPTY: FormValues = { nome: "", telefone: "", mensagem: "" };
/** Envio mais rápido que isto depois de abrir a página indica robô. */
const MIN_FILL_TIME = 2000;

async function send(values: FormValues) {
  if (formMode === "simulado") {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return;
  }
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: web3formsKey,
      subject: `Contato pelo site: ${values.nome.trim()}`,
      from_name: business.name,
      name: values.nome.trim(),
      phone: values.telefone,
      message: values.mensagem.trim(),
    }),
    signal: AbortSignal.timeout(15000),
  });
  const result: { success?: boolean } = await response.json();
  if (!response.ok || !result.success) throw new Error("Envio recusado");
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "parado" | "enviando" | "sucesso" | "erro"
  >("parado");
  const openedAt = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sucesso") result.current?.focus();
  }, [status]);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field])
      setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "enviando") return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("parado");
      document.getElementById("contato-" + first)?.focus();
      return;
    }
    if (trap.current?.value || Date.now() - openedAt.current < MIN_FILL_TIME) {
      setStatus("erro");
      return;
    }
    setStatus("enviando");
    try {
      await send(values);
      track("envio_formulario");
      setValues(EMPTY);
      setStatus("sucesso");
    } catch {
      setStatus("erro");
    }
  }

  if (status === "sucesso") {
    return (
      <div className="form-result" ref={result} tabIndex={-1} role="status">
        <h3>
          {formMode === "simulado" ? "Simulação concluída" : "Mensagem enviada"}
        </h3>
        <p>
          {formMode === "simulado"
            ? "Nada foi enviado nem salvo. Na versão oficial, a mensagem chega à barbearia."
            : "A equipe vai responder pelo telefone que você informou."}
        </p>
        <Button variant="secondary" onClick={() => setStatus("parado")}>
          Escrever outra mensagem
        </Button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <h3>Envie uma mensagem</h3>
      {formMode === "simulado" && (
        <p className="form-note">
          Formulário de demonstração: o que você digitar não é enviado nem
          salvo.
        </p>
      )}
      <Field
        id="contato-nome"
        label="Nome"
        name="nome"
        autoComplete="name"
        maxLength={80}
        value={values.nome}
        error={errors.nome}
        onValue={(value) => update("nome", value)}
      />
      <Field
        id="contato-telefone"
        label="Telefone com DDD"
        name="telefone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={values.telefone}
        error={errors.telefone}
        onValue={(value) => update("telefone", formatPhone(value))}
      />
      <Field
        multiline
        id="contato-mensagem"
        label="Mensagem"
        name="mensagem"
        maxLength={1000}
        placeholder="Ex.: corte e barba no sábado de manhã"
        value={values.mensagem}
        error={errors.mensagem}
        onValue={(value) => update("mensagem", value)}
      />
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="contato-site">Não preencha este campo</label>
        <input
          ref={trap}
          id="contato-site"
          name="site"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {status === "erro" && (
        <p className="form-alert" role="alert">
          Não foi possível enviar. Sua mensagem continua aqui: tente de novo ou
          fale pelo telefone {business.phone}.
        </p>
      )}
      <Button type="submit" aria-disabled={status === "enviando"}>
        {status === "enviando" ? "Enviando…" : "Enviar mensagem"}
      </Button>
      <p className="form-note">
        Seus dados servem só para responder a este contato. Veja a{" "}
        <Link href="/privacidade">política de privacidade</Link>.
      </p>
    </form>
  );
}
