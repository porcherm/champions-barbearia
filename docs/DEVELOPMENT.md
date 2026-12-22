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
| npm run format | Formatação consistente dos módulos |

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

Ajuste os tokens CSS em app/globals.css e a composição específica em app/page.tsx. Troque public/images/hero.webp por imagem aprovada, revise o alt em config/business.ts e substitua o ícone provisório. As fontes locais mantêm os arquivos de licença disponíveis.
