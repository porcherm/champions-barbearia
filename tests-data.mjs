import assert from "node:assert/strict";
import { test } from "node:test";
import { business, demo, links, mapUrl } from "./config/business.ts";
import { offers, categories } from "./data/offers.ts";

test("dados comerciais e canais têm formato coerente", () => {
  assert.ok(business.name.trim());
  assert.match(business.number, /^55\d{10,11}$/);
  assert.equal(business.phoneNumber, business.number);
  assert.ok(["catalogo", "servicos"].includes(business.route));
  assert.equal(links.length, 4);
  assert.ok(links.some(([href]) => href === "/" + business.route));
  if (business.social) {
    const social = new URL(business.social);
    assert.equal(social.protocol, "https:");
    assert.equal(social.hostname, "www.instagram.com");
  }
  assert.equal(typeof business.whatsapp, "boolean");
  assert.equal(business.addressConfirmed, Boolean(mapUrl));
  if (mapUrl) {
    const map = new URL(mapUrl);
    assert.equal(map.hostname, "www.google.com");
    assert.equal(map.searchParams.get("api"), "1");
    assert.ok(map.searchParams.get("query")?.includes(business.name));
  }
});

test("opções de catálogo têm slugs únicos e preços não confirmados", () => {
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

test("demonstração é o padrão, sem publicação automática", () => {
  assert.equal(demo, true);
});
