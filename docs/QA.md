# Verificação técnica — champions-barbearia

Data: 21/12/2026. Dependências da Fiore Bella instaladas por npm ci; a mesma resolução de dependências foi reutilizada para testar o código independente dos projetos. O ZIP não inclui node_modules.

| Verificação | Resultado |
|---|---|
| npm run format | Executado |
| npm run test:data | Aprovado (3 testes) |
| npm run lint | Aprovado |
| npm run typecheck | Aprovado (TypeScript strict) |
| npm run build | Aprovado |
| HTML estático gerado | Aprovado |
| Páginas inspecionadas | 7 |
| Destinos internos válidos | 7 |
| Alvos externos auditados (sem iniciar contato) | 2 |
| Rotas HTTP 200 no servidor de produção | 10 |
| Playwright / responsividade (site publicado no GitHub Pages) | Aprovado (1.1.0 e 1.1.1): 7 páginas, 7 links internos, 5 larguras, menu, filtros, contato cancelado e FAQ |
| Lighthouse (site publicado, mobile e desktop) | Executado: veja a seção abaixo |

Os testes de dados validam consistência das configurações comerciais, slugs exclusivos, categorias, preço não confirmado, formato de telefone e modo demonstrativo. Não confirmam que os dados comerciais continuam vigentes. A inspeção do HTML compilado verificou H1 único, idioma pt-BR, existência das páginas destino dos links internos, alt em imagens, caminhos dos ativos, ausência de links externos diretos no modo demonstração, noindex/nofollow, robots com bloqueio geral e sitemap sem entradas. Esses checks não substituem inspeção visual, testes de teclado e navegador, auditoria WCAG ou verificação de performance.

## Playwright no GitHub Pages — 21/12/2026 (versões 1.1.0 e 1.1.1)

A suíte tests.mjs foi executada em Chromium (Playwright) contra https://porcherm.github.io/champions-barbearia/, versão publicada pelo workflow de Pages. Resultado: **aprovado** — 7 páginas, 7 links internos válidos, ausência de overflow horizontal em 320, 375, 768, 1024 e 1440 px, menu mobile, pesquisa, filtro, estado vazio, detalhes, FAQ, noindex/nofollow, robots com bloqueio geral, sitemap sem entradas e nenhum erro de JavaScript. A confirmação de contato foi cancelada; nenhuma mensagem foi enviada nem ligação iniciada.

**Reexecução na versão 1.1.1** (após as correções de acessibilidade, com o site já republicado): npm test contra https://porcherm.github.io/champions-barbearia/ novamente **aprovado**, com o mesmo resultado — 7 páginas, 7 links internos, cinco larguras sem overflow horizontal, menu, filtros, contato cancelado, FAQ, noindex/nofollow e nenhum erro de JavaScript. O tests.mjs usado é o do próprio repositório, sem adaptações.

Execução: BASE_URL=https://porcherm.github.io BASE_PATH=/champions-barbearia npm test (com o tests.mjs do próprio repositório). BASE_PATH informa o subcaminho em que o Pages hospeda o site; sem a variável, o teste continua usando a raiz (localhost:3000), o que foi reconferido no agropet-ritter com build e npm start locais.

## Lighthouse no GitHub Pages — 21/12/2026 (versão 1.1.1)

Lighthouse 13.9.1, Chromium 1260 em modo headless, contra https://porcherm.github.io/champions-barbearia/, depois das correções de acessibilidade (uma execução por perfil; mobile com a simulação padrão e desktop com --preset=desktop). Medidas em máquina local Windows, sem controle de carga: as notas de desempenho variam entre execuções.

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---|---|---|
| Mobile | 100 | 100 | 100 | 63 | 1.5 s | 0 | 80 ms |
| Desktop | 100 | 100 | 100 | 63 | 0.3 s | 0 | 0 ms |

- **Acessibilidade antes das correções (versão 1.1.0):** 98 no mobile e 98 no desktop, por ordem dos títulos (h3 sem h2 anterior); além disso, o nome acessível do link da marca divergia do texto visível (auditoria sem peso na nota). Corrigido na versão 1.1.1 e confirmado nesta execução.
- **SEO 63: esperado.** A única auditoria de SEO reprovada é "Page is blocked from indexing" (is-crawlable), consequência intencional do modo demonstração (noindex/nofollow e robots com bloqueio geral). Com a versão oficial (NEXT_PUBLIC_DEMO=false e domínio HTTPS autorizado), essa auditoria deve deixar de reprovar; isso não foi testado.
- Oportunidades de desempenho informativas, comuns ao lote: tempo de cache dos arquivos (definido pelo GitHub Pages), JavaScript não usado/legado, CSS bloqueando renderização e descoberta da imagem principal (LCP).
- Nenhuma auditoria de acessibilidade automática reprovada nesta execução e nenhum aviso de execução do Lighthouse.

Lighthouse é auditoria automatizada: não substitui revisão manual de acessibilidade (teclado, leitor de tela), conformidade WCAG completa nem revisão visual.

## Redesign visual — versão 1.2.0 — 22/12/2026

Verificação do build estático com o prefixo do GitHub Pages, servido localmente (o site publicado só reflete estes resultados após o deploy).

- npm run lint, npm run typecheck e npm run build: aprovados.
- npm test (Playwright): aprovado, incluindo ausência de rolagem horizontal em 320, 375, 768, 1024 e 1440 px, menu mobile, busca, filtros, detalhes, FAQ e contato com confirmação.
- Lighthouse local (Lighthouse CLI, Chromium headless):

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 78 | 100 | 96 | 63 |
| Desktop | 100 | 100 | 96 | 63 |

- SEO abaixo de 100 é esperado: a demonstração mantém noindex e robots bloqueado até autorização. Notas de desempenho variam conforme a carga da máquina de teste.
- Contraste: nenhuma falha de color-contrast no Lighthouse (mínimo 4,5:1). Ajustes feitos durante o redesign em gabi-hair e manias-de-bicho para atingir o mínimo.
- Alterações desta versão: tema visual próprio, novas fontes locais (SIL OFL) e animação do menu mobile (abre com mola, links em cascata, link atual em pílula; respeita prefers-reduced-motion).

### Sites publicados — 22/12/2026

Após o deploy da versão 1.2.0, `npm test` foi executado contra o site publicado (`BASE_URL=https://porcherm.github.io`, `BASE_PATH=/<pasta>`): aprovado (código de saída 0), incluindo ausência de rolagem horizontal de 320 a 1440 px. Os números de Lighthouse acima continuam sendo da verificação local anterior ao deploy.

### Polimento 1.2.1 — 22/12/2026

Verificação local do build (prefixo do GitHub Pages): lint, typecheck, build e npm test aprovados. Lighthouse local (Desempenho / Acessibilidade / Boas práticas / SEO): mobile 84 / 100 / 96 / 63; desktop 100 / 100 / 96 / 63. Esta versão ainda não foi testada no site publicado.

### Toque e legibilidade 1.2.2 — 22/12/2026

Auditoria em 390 px: nenhum alvo interativo visível abaixo de 44 px e nenhum texto abaixo de 12 px. Verificação local do build (prefixo do GitHub Pages): lint, typecheck, build e npm test aprovados. Lighthouse local (Desempenho / Acessibilidade / Boas práticas / SEO): mobile 85 / 100 / 96 / 63; desktop 100 / 100 / 96 / 63. Esta versão ainda não foi testada no site publicado.

## Página inicial 2.0.0 — 24/12/2026

Verificação local, no Windows. Esta versão ainda não foi publicada nem testada no site publicado.

- Lint, typecheck, build (padrão, exportação da demonstração e modo oficial) e npm run test:data (6 testes): aprovados.
- npm test: aprovado com npm start e com a exportação estática. Cobre 8 páginas, 13 links internos, 320, 360, 768, 1024 e 1440 px sem rolagem horizontal, CTA na primeira tela, menu, FAQ, filtros, contato, formulário simulado, galeria, mapa e nenhum erro no console.
- npm run test:oficial: aprovado com domínio, Web3Forms e Google Analytics fictícios. Cobre SEO, dados estruturados, consentimento, eventos e formulário com erro e sucesso.
- Na exportação feita no Windows, os arquivos __next.* foram renomeados na cópia de teste para os nomes gerados em Linux (veja docs/DEVELOPMENT.md).

Lighthouse 13 local, uma execução por perfil:

| Página inicial | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Modo oficial, mobile | 99 | 100 | 100 | 100 |
| Modo oficial, desktop | 100 | 100 | 100 | 100 |
| Demonstração, mobile | 100 | 100 | 100 | 63 |

O SEO da demonstração cai só pelo bloqueio de indexação, que é intencional. Serviços, detalhe de serviço, sobre, contato e privacidade tiveram 100 em acessibilidade e boas práticas.

Não testado: entrega real pelo Web3Forms, coleta real no Google Analytics, leitor de tela, Safari, Firefox e aparelhos físicos.

## Limitações

- Auditoria WCAG manual, testes de teclado e leitor de tela e revisão visual de screenshots não foram executados. As notas do Lighthouse acima são automáticas e variam entre execuções.
- npm run lint, typecheck e build seguem os resultados da tabela acima; o build de exportação estática (GITHUB_PAGES=true) também foi concluído pelo workflow de Pages.
- Alvos externos (WhatsApp/telefone) foram auditados sem iniciar contato.

### Como repetir no Windows

1. Localmente: npm ci e npm run build; em outro terminal, npm start; depois npx playwright install chromium e npm test (BASE_URL padrão http://localhost:3000).
2. Contra o GitHub Pages (PowerShell): $env:BASE_URL="https://porcherm.github.io"; $env:BASE_PATH="/champions-barbearia"; npm test
