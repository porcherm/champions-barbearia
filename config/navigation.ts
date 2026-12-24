import { business } from "./business";
import { gallery } from "../data/gallery";

/** Links do menu: âncoras da página inicial. */
export const sections: [string, string][] = [
  ["/#servicos", business.listing],
  ["/#como-funciona", "Como funciona"],
  ...(gallery.length ? [["/#galeria", "Galeria"] as [string, string]] : []),
  ["/#duvidas", "Dúvidas"],
  ["/#contato", "Contato"],
];
