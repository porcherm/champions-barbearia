"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { links } from "../config/business";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const currentPath = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="navigation"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="nav"
        aria-label="Navegação principal"
        className={open ? "open" : ""}
      >
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={currentPath === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
