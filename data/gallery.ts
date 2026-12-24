import { demo } from "../config/business";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** true = arte provisória. Some na versão oficial. */
  placeholder?: boolean;
};

const provisional = (file: string, caption: string): GalleryItem => ({
  src: `/images/galeria/${file}.svg`,
  alt: `Espaço reservado para foto: ${caption.toLowerCase()}`,
  caption: `Foto a inserir: ${caption.toLowerCase()}`,
  width: 1200,
  height: 900,
  placeholder: true,
});

/** Troque por fotos autorizadas em WebP ou AVIF (public/images/galeria). */
const items: GalleryItem[] = [
  provisional("corte", "Corte masculino"),
  provisional("infantil", "Corte infantil"),
  provisional("barba", "Barba"),
  provisional("ambiente", "Ambiente"),
  provisional("fachada", "Fachada"),
  provisional("equipe", "Equipe"),
];

export const gallery = items.filter((item) => demo || !item.placeholder);
