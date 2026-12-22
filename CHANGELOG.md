# Changelog

## 1.1.1 — 21/12/2026

- Acessibilidade: o link da marca deixa de usar aria-label divergente do texto visível (auditoria label-content-name-mismatch do Lighthouse).
- Acessibilidade: título h2 oculto visualmente antes dos destaques da página inicial, corrigindo a ordem dos títulos (heading-order).

## 1.1.0 — 21/12/2026

- Adicionados repositório Git próprio, workflow de GitHub Pages e exportação estática condicionada a GITHUB_PAGES=true.
- robots e sitemap marcados como estáticos; caminho da imagem principal respeita NEXT_PUBLIC_BASE_PATH.
- Demonstração permanece ativa (noindex).
- tests.mjs aceita BASE_PATH (subcaminho) para testar o site publicado no GitHub Pages.

## 1.0.0 — 21/12/2026

- Criada proposta comercial demonstrativa independente.
- Arquitetura Next.js, TypeScript estrito, dados centralizados e componentes reutilizáveis.
- Home personalizada, catálogo/serviços, detalhes, contato e página institucional.
- Contato externo condicionado à confirmação em demonstração; SEO bloqueado.
- Imagens ilustrativas geradas para este projeto; nenhum ativo oficial reproduzido.
- Documentação de arquitetura, negócio, manutenção, implantação e aprovações.
