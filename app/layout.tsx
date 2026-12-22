import "./globals.css";
import Link from "next/link";
import localFont from "next/font/local";
import { business, links, demo } from "../config/business";
import type { ReactNode } from "react";
import Nav from "../components/Nav";
import { Brand, Channels, DemoNotice, Location } from "../components/Common";
import { ContactButton } from "../components/Contact";

// --serif: fonte de títulos; --sans: fonte de texto (identidade tipográfica própria do site)
const sans = localFont({
  src: "./fonts/archivo-latin-wght-normal.woff2",
  variable: "--sans",
  display: "swap",
});
const serif = localFont({
  src: "./fonts/archivo-latin-wght-normal.woff2",
  variable: "--serif",
  display: "swap",
});
export const metadata = { robots: { index: !demo, follow: !demo } };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={sans.variable + " " + serif.variable}>
      <body className={business.theme}>
        <a className="skip-link" href="#principal">
          Ir ao conteúdo
        </a>
        <DemoNotice />
        <header>
          <div className="wrap navbar">
            <Brand />
            <Nav />
            <ContactButton className="btn nav-cta">
              {business.cta}
            </ContactButton>
          </div>
        </header>
        <main id="principal">{children}</main>
        <footer>
          <div className="wrap">
            <div className="footer-grid">
              <div>
                <Brand />
                <p>{business.label} em Cachoeirinha/RS.</p>
              </div>
              <div className="footer-links">
                <h3>Navegação</h3>
                {links.map(([href, label]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </div>
              <Channels />
              <Location />
            </div>
            <div className="footer-bottom">
              © {new Date().getFullYear()} {business.name}.{" "}
              {demo ? "Proposta demonstrativa não oficial." : ""}
            </div>
          </div>
        </footer>
        <ContactButton className="float" iconOnly />
      </body>
    </html>
  );
}
