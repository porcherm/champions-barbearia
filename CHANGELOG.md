# Changelog

## 1.2.2 — 22/12/2026

- Alvos de toque com no mínimo 44 px (links de texto, menu mobile, links e botões do rodapé, perguntas do FAQ).
- Legendas das fotos com 13 px (antes abaixo de 12 px).

## 1.2.1 — 22/12/2026

- Polimento tipográfico: rótulos pequenos (etiquetas, eyebrows, botões, menu e perguntas) deixam de usar maiúsculas com espaçamento largo e passam a caixa normal, com no mínimo 13 px.

## 1.2.0 — 22/12/2026

- Redesign visual exclusivo: conceito arena: azul-marinho e dourado; assinatura visual: placar, foto em paralelogramo e etapas numeradas.
- Nova tipografia (Archivo) com fontes locais sob licença SIL OFL (arquivos LICENSE em app/fonts).
- Estrutura, conteúdo, ordem das seções, demonstração, noindex, aviso de imagem ilustrativa e confirmação de contato inalterados.
- Menu mobile animado: abre com mola, links entram em cascata e o link atual vira pílula (respeita prefers-reduced-motion).
- Contraste mínimo de 4,5:1, foco visível, link de salto e sem rolagem horizontal de 320 a 1440 px mantidos; prefers-reduced-motion respeitado.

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
