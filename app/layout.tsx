import "./globals.css";
import Link from "next/link";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import type { Viewport } from "next";
import { business, demo, links } from "../config/business";
import { sections } from "../config/navigation";
import { Brand, Channels, DemoNotice, place } from "../components/Common";
import { ConsentBanner, ConsentReset } from "../components/Consent";
import { ContactButton } from "../components/Contact";
import Nav from "../components/Nav";

const archivo = localFont({
  src: "./fonts/archivo-latin-wght-normal.woff2",
  variable: "--archivo",
  weight: "100 900",
  display: "swap",
});
export const metadata = { robots: { index: !demo, follow: !demo } };
export const viewport: Viewport = { themeColor: "#0b2239" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={archivo.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#principal">
          Ir ao conteúdo
        </a>
        <DemoNotice />
        <header className="site-header on-dark">
          <div className="wrap navbar">
            <Brand />
            <Nav />
            <ContactButton className="btn nav-cta">
              <span className="cta-long">{business.cta}</span>
              <span className="cta-short">
                {business.whatsapp ? "WhatsApp" : "Ligar"}
              </span>
            </ContactButton>
          </div>
        </header>
        <main id="principal" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer on-dark">
          <div className="wrap">
            <div className="footer-grid">
              <div className="stack">
                <Brand />
                <p className="muted">
                  {business.address}
                  <br />
                  {place}
                </p>
              </div>
              <div className="footer-links">
                <h2 className="footer-title">Na página inicial</h2>
                {sections.map(([href, label]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </div>
              <div className="footer-links">
                <h2 className="footer-title">Páginas</h2>
                {links.map(([href, label]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </div>
              <div>
                <h2 className="footer-title">Contato</h2>
                <Channels />
              </div>
            </div>
            <div className="footer-bottom">
              <p>
                © {new Date().getFullYear()} {business.name}.
                {demo && " Proposta demonstrativa não oficial."}
              </p>
              <ConsentReset />
            </div>
          </div>
        </footer>
        <ContactButton className="float" iconOnly />
        <ConsentBanner />
      </body>
    </html>
  );
}
