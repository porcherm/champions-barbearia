# Barbearia Champions

Demonstração comercial não oficial de um website para Barbearia Champions, em Cachoeirinha/RS. A solução apresenta **barbearia**, organiza as opções de atendimento e orienta o visitante a consultar o estabelecimento. O projeto não recebe reservas, não cobra pagamentos e não coleta dados pessoais.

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

- app/: rotas Next.js App Router, estilos e metadados.
- components/: componentes de interface, navegação e contato.
- config/business.ts: dados comerciais, textos e regras de demonstração.
- data/offers.ts: dados tipados do catálogo/serviços.
- lib/: geração de metadados e links de contato.
- public/images/: imagem WebP gerada, explicitamente ilustrativa.
- docs/: arquitetura, regras comerciais, manutenção, implantação, pendências e verificação.

## Identidade visual

Conceito: arena: azul-marinho e dourado. Assinatura: placar, foto em paralelogramo e etapas numeradas. Fontes: Archivo (locais, licença SIL OFL em app/fonts). O tema fica na parte final de app/globals.css (a partir da linha 773); as linhas anteriores são a base estrutural comum e não devem mudar sem necessidade. Imagens continuam ilustrativas.

## Escopo e manutenção

Rotas: /, /servicos, /servicos/[slug], /sobre, /contato. Existem pesquisa sem acentos, filtros por categoria, estado vazio, páginas de detalhe, FAQ, menu responsivo e encaminhamento de contato mediante confirmação.

A paleta, a marca tipográfica e a fotografia são conceitos de demonstração, não identidade oficial. O preço e a disponibilidade de cada opção permanecem sob consulta.

Os contatos externos exigem confirmação no modo demonstrativo. Nenhuma mensagem é enviada automaticamente. Não há publicação pública. Consulte [Deployment](docs/DEPLOYMENT.md) para ativar uma versão aprovada.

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
