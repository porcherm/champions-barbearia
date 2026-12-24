"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { gallery } from "../data/gallery";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = gallery[index];
  const move = (step: number) =>
    setIndex((value) => (value + step + gallery.length) % gallery.length);

  return (
    <>
      <ul className="gallery">
        {gallery.map((item, position) => (
          <li key={item.src}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(position);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={base + item.src}
                alt=""
                width={item.width}
                height={item.height}
              />
              <span className="gallery-caption">
                <span className="sr-only">Ampliar. </span>
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox on-dark"
        aria-label="Imagem ampliada"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <Image
          src={base + current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
        />
        <div className="lightbox-bar">
          <p aria-live="polite">
            {current.caption} ({index + 1} de {gallery.length})
          </p>
          <button
            type="button"
            className="icon-button"
            aria-label="Imagem anterior"
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Próxima imagem"
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button lightbox-close"
            aria-label="Fechar"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
