import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section wrap stack">
      <h1>Página não encontrada</h1>
      <p>O endereço não existe ou foi alterado.</p>
      <Link className="btn" href="/">
        Voltar ao início
      </Link>
    </section>
  );
}
