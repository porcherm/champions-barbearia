# Arquitetura — Barbearia Champions

## Decisões técnicas

O projeto preserva o formato técnico da Fiore Bella: Next.js App Router, React, TypeScript, Tailwind CSS 4, Lucide React, fontes locais, npm e ESLint. O TypeScript opera com strict ativado. Não há backend: o contato ocorre por telefone ou WhatsApp e, na versão oficial, o formulário é entregue por e-mail pelo Web3Forms.

## Camadas e responsabilidades

| Módulo | Responsabilidade |
|---|---|
| app | Composição de páginas, roteamento, metadados e estilos |
| components | Apresentação e interação: navegação, filtros, detalhes, contato |
| config/business.ts | Dados e parâmetros comerciais, endereço, contatos, flags |
| config/integrations.ts | Modo do formulário (simulado, ativo ou indisponível) e do analytics |
| config/navigation.ts | Links do menu; a galeria sai quando não há fotos |
| data | Serviços, galeria e depoimentos |
| lib/contact.ts, lib/form.ts | Funções puras: link de contato, máscara e validação |
| lib/consent.ts, lib/analytics.ts | Escolha de cookies e Google Analytics, carregado só após o aceite |
| lib/seo.ts, lib/schema.ts | Metadados e dados estruturados |
| components/ui | Componentes base |
| public/images | Imagens locais otimizadas e provisórias |

Server Components são o padrão. São Client Components só os interativos: menu, filtros, contato, formulário, galeria, mapa e aviso de cookies. O catálogo é estático, sem prometer estoque ou agenda. A composição evita controles duplicados e concentra as decisões comerciais na configuração, reduzindo acoplamento.

## Fluxo

Visitante explora opções → consulta detalhes → seleciona contato → confirmação de navegação no modo demo → telefone ou WhatsApp → negociação conduzida pelo estabelecimento.

## Privacidade e segurança

- Demonstração: formulário simulado, analytics desligado e nenhuma requisição externa antes de uma ação do visitante.
- Versão oficial: o Google Analytics só carrega após o aceite, que pode ser retirado no rodapé. O mapa só carrega ao toque.
- Antispam: campo oculto e tempo mínimo de preenchimento de 2 segundos. O Web3Forms tem filtro próprio.
- A chave do Web3Forms e o ID do Analytics são públicos por natureza.

## Design

Conceito arena, com tokens em app/styles/tokens.css: marinho #0B2239, creme #F4F1E8 e dourado #F2B632 como destaque. A fotografia gerada é fictícia e não representa o local nem funcionários. A marca oficial será substituída mediante autorização.

## Limites

Sem integração de agenda, pagamento, e-commerce, login ou backend. Não é uma página já aprovada pela marca. A ausência de site próprio é indício de oportunidade, não prova absoluta.
