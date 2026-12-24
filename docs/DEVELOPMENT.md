# Guia de desenvolvimento

Este repositório é independente: instale as próprias dependências e execute a partir desta pasta. Não depende de outro website do lote.

## Comandos

| Comando | Finalidade |
|---|---|
| npm ci | Instala versões do package-lock |
| npm run dev | Servidor local com atualização |
| npm run lint | ESLint |
| npm run typecheck | Geração de tipos de rotas e TypeScript |
| npm run build | Compilação |
| npm run test:data | Testes de invariantes dos dados comerciais (sem navegador) |
| npm test | Testes Playwright (servidor ativo) |
| npm run test:oficial | Testes do modo oficial, com serviços externos simulados |
| npm run format | Formatação consistente dos módulos |

## Testar o modo oficial (PowerShell)

    $env:NEXT_PUBLIC_DEMO="false"; $env:NEXT_PUBLIC_SITE_URL="https://champions.example"
    $env:NEXT_PUBLIC_WEB3FORMS_KEY="chave-de-teste"; $env:NEXT_PUBLIC_GA_ID="G-TESTE123"
    npm run build; npm start

Em outro terminal, rode npm run test:oficial. Os serviços externos são simulados no navegador e nada é enviado. Depois, feche os terminais para descartar as variáveis.

No Windows, a exportação estática (GITHUB_PAGES=true) grava os arquivos __next.* em subpastas e gera avisos 404 de pré-carregamento quando servida localmente. O build do GitHub Pages roda em Linux e não tem esse efeito. Para testar no Windows, prefira npm run build e npm start.

## Boas práticas

- Use nomes claros e funções com uma responsabilidade.
- Escreva componentes reutilizáveis quando existe repetição real; evite abstrações prematuras.
- Mantenha Client Components restritos à interatividade.
- Centralize alterações comerciais em config/business.ts.
- Ao alterar uma opção, mantenha slug exclusivo em data/offers.ts.
- Não adicione preços ou serviços não confirmados.
- Use fontes locais, imagens WebP autorizadas, texto alternativo e estados vazios claros.
- Não grave dados pessoais nem segredos em variáveis NEXT_PUBLIC.
- Antes de subir alterações, execute lint, typecheck, build e testes.

## Atualização de identidade

Ajuste os tokens em app/styles/tokens.css. Para trocar a foto principal, gere hero-384 e hero-512 em AVIF e WebP em public/images, refaça og.jpg (1200 x 630), revise o texto alternativo em config/business.ts e substitua app/icon.svg. As fontes locais mantêm os arquivos de licença disponíveis.
