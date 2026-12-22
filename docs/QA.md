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
| Playwright / responsividade (site publicado no GitHub Pages) | Aprovado: 7 páginas, 7 links internos, 5 larguras, menu, filtros, contato cancelado e FAQ |
| Lighthouse | Não executado |

Os testes de dados validam consistência das configurações comerciais, slugs exclusivos, categorias, preço não confirmado, formato de telefone e modo demonstrativo. Não confirmam que os dados comerciais continuam vigentes. A inspeção do HTML compilado verificou H1 único, idioma pt-BR, existência das páginas destino dos links internos, alt em imagens, caminhos dos ativos, ausência de links externos diretos no modo demonstração, noindex/nofollow, robots com bloqueio geral e sitemap sem entradas. Esses checks não substituem inspeção visual, testes de teclado e navegador, auditoria WCAG ou verificação de performance.

## Playwright no GitHub Pages — 21/12/2026

A suíte tests.mjs foi executada em Chromium (Playwright) contra https://porcherm.github.io/champions-barbearia/, versão publicada pelo workflow de Pages. Resultado: **aprovado** — 7 páginas, 7 links internos válidos, ausência de overflow horizontal em 320, 375, 768, 1024 e 1440 px, menu mobile, pesquisa, filtro, estado vazio, detalhes, FAQ, noindex/nofollow, robots com bloqueio geral, sitemap sem entradas e nenhum erro de JavaScript. A confirmação de contato foi cancelada; nenhuma mensagem foi enviada nem ligação iniciada.

Adaptação: como o site publicado fica em /champions-barbearia/ com barra final, a execução usou uma cópia temporária de tests.mjs que apenas acrescenta esse prefixo aos caminhos e às URLs esperadas; as asserções são as mesmas. O tests.mjs do repositório continua assumindo o site na raiz (npm start em localhost:3000).

## Limitações

- Lighthouse, auditoria WCAG, testes de teclado e revisão visual de screenshots não foram executados; nenhuma nota é reivindicada.
- npm run lint, typecheck e build seguem os resultados da tabela acima; o build de exportação estática (GITHUB_PAGES=true) também foi concluído pelo workflow de Pages.
- Alvos externos (WhatsApp/telefone) foram auditados sem iniciar contato.

### Como repetir no Windows

1. npm ci e npm run build; em outro terminal, npm start.
2. npx playwright install chromium e npm test (contra localhost:3000).
