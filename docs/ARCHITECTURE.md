# Arquitetura — Barbearia Champions

## Decisões técnicas

O projeto preserva o formato técnico da Fiore Bella: Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide React, fontes locais, npm e ESLint. O TypeScript opera com strict ativado. Não há backend porque a conversão ocorre em um canal externo, sem armazenamento de pedidos ou cadastros.

## Camadas e responsabilidades

| Módulo | Responsabilidade |
|---|---|
| app | Composição de páginas, roteamento, metadados e estilos |
| components | Apresentação e interação: navegação, filtros, detalhes, contato |
| config/business.ts | Dados e parâmetros comerciais, endereço, contatos, flags |
| data/offers.ts | Dados do catálogo/serviços tipados e respectivas categorias |
| lib/contact.ts | Função pura responsável por gerar o link de contato |
| lib/seo.ts | Metadados SEO do website |
| public/images | Imagem local otimizada e provisória |

Server Components são o padrão. Apenas a navegação, filtros e confirmação externa precisam de Client Components. O catálogo é estático, sem prometer estoque ou agenda. A composição evita controles duplicados e concentra as decisões comerciais na configuração, reduzindo acoplamento.

## Fluxo

Visitante explora opções → consulta detalhes → seleciona contato → confirmação de navegação no modo demo → telefone ou WhatsApp → negociação conduzida pelo estabelecimento.

## Design

Tema exclusivo **champions**. Direção artística proposta: cor principal #936423, fundo #f7f4eb; composição da home e hierarquia visual próprias. A fotografia gerada é fictícia e não representa o local nem funcionários. A marca oficial será substituída mediante autorização.

## Limites

Sem integração de agenda, pagamento, e-commerce, analytics, login ou backend. Não é uma página já aprovada pela marca. A ausência de site próprio é indício de oportunidade, não prova absoluta.
