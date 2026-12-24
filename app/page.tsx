import { business } from "../config/business";
import { localBusinessSchema } from "../lib/schema";
import { seo } from "../lib/seo";
import {
  ContactSection,
  FAQ,
  GallerySection,
  Hero,
  Services,
  Steps,
  Strengths,
  Testimonials,
} from "../components/Common";

export const metadata = seo(
  "/",
  `${business.label} em ${business.city}`,
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema()).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <Hero />
      <Services />
      <Strengths />
      <Steps />
      <GallerySection />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
