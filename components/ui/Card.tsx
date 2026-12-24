import type { ReactNode } from "react";

export function Card({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "article" | "figure";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={"card " + className}>{children}</Tag>;
}

/** Marca conteúdo que a barbearia ainda precisa fornecer. Use só em demonstração. */
export function Placeholder({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="placeholder">
      <span className="placeholder-tag">{label}</span>
      <p>{children}</p>
    </div>
  );
}
