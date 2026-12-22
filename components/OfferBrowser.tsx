"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { offers, categories } from "../data/offers";
import { OfferCard } from "./Offers";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function OfferBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = useMemo(
    () =>
      offers.filter(
        (offer) =>
          (!category || offer.category === category) &&
          normalize(offer.name + " " + offer.description).includes(
            normalize(query),
          ),
      ),
    [query, category],
  );

  function reset() {
    setQuery("");
    setCategory("");
  }

  return (
    <>
      <div className="filters">
        <label>
          <span>Pesquisar</span>
          <span className="input-wrap">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome"
            />
          </span>
        </label>
        <label>
          <span>Categoria</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Todas as categorias</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <button className="btn btn-secondary" onClick={reset}>
          Limpar filtros
        </button>
      </div>
      <p role="status" className="result-count">
        {filtered.length}{" "}
        {filtered.length === 1 ? "opção encontrada" : "opções encontradas"}
      </p>
      {filtered.length === 0 ? (
        <div className="empty">
          <h2>Nenhuma opção encontrada</h2>
          <p>Experimente outro termo ou limpe os filtros.</p>
          <button className="btn" onClick={reset}>
            Mostrar todas
          </button>
        </div>
      ) : (
        <div className="offer-grid">
          {filtered.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </div>
      )}
    </>
  );
}
