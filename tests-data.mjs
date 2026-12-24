import assert from "node:assert/strict";
import { test } from "node:test";
import { business, demo, links, mapEmbedUrl, mapUrl } from "./config/business.ts";
import { offers, categories } from "./data/offers.ts";
import { testimonials } from "./data/testimonials.ts";
import { contactUrl } from "./lib/contact.ts";
import { formatPhone, validate } from "./lib/form.ts";

test("dados comerciais e canais têm formato coerente", () => {
  assert.ok(business.name.trim());
  assert.match(business.number, /^55\d{10,11}$/);
  assert.equal("55" + business.phone.replace(/\D/g, ""), business.number);
  assert.equal(new Set(links.map(([href]) => href)).size, links.length);
  for (const href of ["/", "/" + business.route, "/contato", "/privacidade"])
    assert.ok(links.some(([link]) => link === href), href);
  if (business.instagram) {
    const social = new URL(business.instagram);
    assert.equal(social.protocol, "https:");
    assert.equal(social.hostname, "www.instagram.com");
  }
  assert.equal(typeof business.whatsapp, "boolean");
  for (const url of [mapUrl, mapEmbedUrl]) {
    assert.equal(new URL(url).hostname, "www.google.com");
    assert.ok(url.includes(encodeURIComponent(business.address)));
  }
});

test("serviços têm slugs únicos e preços não confirmados", () => {
  assert.ok(offers.length >= 2);
  assert.equal(new Set(offers.map((offer) => offer.slug)).size, offers.length);
  for (const offer of offers) {
    assert.match(offer.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(offer.name.trim());
    assert.ok(offer.description.trim());
    assert.ok(categories.includes(offer.category));
    assert.equal(offer.price, null);
    assert.equal(offer.requiresConfirmation, true);
  }
});

test("depoimentos, quando existirem, têm texto e autor", () => {
  for (const item of testimonials) {
    assert.ok(item.quote.trim());
    assert.ok(item.author.trim());
  }
});

test("demonstração é o padrão, sem publicação automática", () => {
  assert.equal(demo, true);
});

test("link de contato: ligação ou WhatsApp com mensagem preenchida", () => {
  const channel = { name: "Barbearia Teste", number: "5551999998888" };
  assert.equal(contactUrl({ ...channel, whatsapp: false }), "tel:+5551999998888");
  const url = new URL(contactUrl({ ...channel, whatsapp: true }, "barba"));
  assert.equal(url.origin + url.pathname, "https://wa.me/5551999998888");
  assert.match(url.searchParams.get("text"), /Barbearia Teste.*barba/);
});

test("telefone é formatado e validado", () => {
  assert.equal(formatPhone("51999998888"), "(51) 99999-8888");
  assert.equal(formatPhone("5133334444"), "(51) 3333-4444");
  assert.equal(formatPhone("+55 51 99999-8888"), "(51) 99999-8888");
  assert.equal(formatPhone("51"), "51");
  const valid = { nome: "Ana", telefone: "(51) 99999-8888", mensagem: "Quero um corte" };
  assert.deepEqual(validate(valid), {});
  assert.deepEqual(validate({ ...valid, telefone: "(51) 3333-4444" }), {});
  for (const telefone of ["", "99999-8888", "(01) 99999-8888", "(51) 89999-8888"])
    assert.ok(validate({ ...valid, telefone }).telefone, telefone);
  assert.deepEqual(Object.keys(validate({ nome: " ", telefone: "", mensagem: "" })), ["nome", "telefone", "mensagem"]);
});
