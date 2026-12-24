import type { ReactNode } from "react";

export function Section({
  id,
  title,
  description,
  className = "",
  innerClassName = "",
  children,
}: {
  id: string;
  title: string;
  description?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={"section " + className}
      aria-labelledby={id + "-titulo"}
    >
      <div className={"wrap " + innerClassName}>
        <div className="section-heading">
          <h2 id={id + "-titulo"}>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
