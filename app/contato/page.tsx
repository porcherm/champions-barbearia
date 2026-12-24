import { business } from "../../config/business";
import { seo } from "../../lib/seo";
import { ContactSection, FAQ } from "../../components/Common";

export const metadata = seo(
  "/contato",
  "Contato",
  `Telefone, endereço e formulário de contato da ${business.name}, em ${business.city}/${business.state}.`,
);

export default function Contact() {
  return (
    <>
      <h1 className="sr-only">Contato da {business.name}</h1>
      <ContactSection />
      <FAQ />
    </>
  );
}
