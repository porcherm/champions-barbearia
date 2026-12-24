# Barbearia Champions

Demonstração comercial não oficial de um website para Barbearia Champions, em Cachoeirinha/RS. A solução apresenta **barbearia**, organiza as opções de atendimento e orienta o visitante a consultar o estabelecimento. O projeto não recebe reservas nem pagamentos. Na demonstração, o formulário é simulado e nenhum dado pessoal é coletado.

## Como executar

Requisitos: Node.js 24 LTS, npm 11 (mesmo padrão da Fiore Bella) e conexão à internet para instalação.

    npm ci
    npm run dev

Acesse http://localhost:3000. Para testar em produção local:

    npm run test:data
    npm run lint
    npm run typecheck
    npm run build
    npm start

Em outro terminal, com o servidor ativo:

    npx playwright install chromium
    npm test

Variáveis opcionais do teste: BASE_URL (padrão http://localhost:3000), BASE_PATH (subcaminho, necessário para o GitHub Pages, ex.: /champions-barbearia) e CHROME_PATH (executável do Chromium). Para testar o site publicado:

    $env:BASE_URL="https://porcherm.github.io"; $env:BASE_PATH="/champions-barbearia"; npm test

## Estrutura

- app/: rotas Next.js, metadados e estilos (app/styles: tokens, base, componentes e seções).
- components/ui/: componentes base (botão, card, seção, campo e placeholder).
- components/: seções da página, menu, formulário, galeria, mapa e aviso de cookies.
- config/business.ts: dados comerciais e textos. config/integrations.ts: formulário e analytics. config/navigation.ts: menu.
- data/: serviços, galeria e depoimentos.
- lib/: contato, validação, consentimento, analytics, SEO e Schema.org.
- public/images/: hero em AVIF/WebP, imagem de compartilhamento e artes provisórias da galeria. O original do hero fica em assets/.
- docs/: arquitetura, regras comerciais, manutenção, implantação, pendências e verificação.

## O que trocar quando os dados chegarem

| Dado | Onde |
|---|---|
| WhatsApp e telefone | config/business.ts: number, phone, whatsapp e phoneConfirmed |
| Horário e Instagram | config/business.ts: hours e instagram |
| Diferenciais e respostas do FAQ | config/business.ts: strengths e faqs |
| Fotos | public/images/galeria (WebP ou AVIF) e data/gallery.ts, sem placeholder |
| Depoimentos autorizados | data/testimonials.ts |
| Domínio, formulário e analytics | variáveis de .env.example |

Os placeholders só aparecem na demonstração. Na versão oficial, galeria e depoimentos vazios somem da página e do menu.

## Identidade visual

Conceito arena: marinho #0B2239, creme #F4F1E8 e dourado #F2B632, usado principalmente nos CTAs. O dourado não serve para texto sobre creme (contraste de 1,6:1). Fonte Archivo local, licença SIL OFL em app/fonts. Os valores ficam em app/styles/tokens.css.

## Escopo

Rotas: /, /servicos, /servicos/[slug], /sobre, /contato e /privacidade. O menu leva às seções da página inicial.

A paleta, a marca tipográfica e a fotografia são conceitos de demonstração, não identidade oficial. Na demonstração, os contatos externos pedem confirmação e nenhuma mensagem é enviada. Consulte [Hospedagem](docs/DEPLOYMENT.md) para ativar uma versão aprovada.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Regras comerciais e fontes](docs/BUSINESS_RULES.md)
- [Desenvolvimento](docs/DEVELOPMENT.md)
- [Hospedagem](docs/DEPLOYMENT.md)
- [Pendências](docs/PENDING_ITEMS.md)
- [Resultados de verificação](docs/QA.md)
- [Changelog](CHANGELOG.md)

## Publicação no GitHub Pages

O workflow [.github/workflows/pages.yml](.github/workflows/pages.yml) executa lint, typecheck e build com exportação estática a cada push na branch main e publica em https://porcherm.github.io/champions-barbearia/.

- Em Settings → Pages do repositório, selecione **Source: GitHub Actions** (a ativação pelo CLI já faz isso).
- A exportação estática só é ativada quando GITHUB_PAGES=true; o desenvolvimento local (npm run dev) e o build padrão não mudam.
- A versão publicada continua em **modo demonstração**: noindex, robots bloqueando indexação e contatos externos com confirmação. Veja [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) antes de habilitar a versão oficial.
