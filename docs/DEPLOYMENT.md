# Implantação e autorização

## Execução local

Use Node 24 e npm 11. Execute npm ci, npm run build e npm start. O servidor padrão é http://localhost:3000. Para alterar a porta, use npm start -- -p 3001. A demonstração está ativada por padrão e não foi publicada.

## Publicação aprovada

Somente após autorização formal e revisão das pendências:

1. Confirme nome, endereço, telefone, canais, ofertas, horários, consentimentos e uso de imagens.
2. Faça uma cópia de .env.example para .env.local, ou defina as mesmas variáveis no serviço de implantação.
3. Configure NEXT_PUBLIC_DEMO=false e NEXT_PUBLIC_SITE_URL=https://dominio-autorizado.example (substitua pela origem HTTPS aprovada).
   - NEXT_PUBLIC_WEB3FORMS_KEY: chave criada em web3forms.com com o e-mail que recebe as mensagens. Sem ela, o formulário não aparece.
   - NEXT_PUBLIC_GA_ID: ID do Google Analytics 4. Sem ele, não há medição nem aviso de cookies.
   - Envie uma mensagem real pelo formulário e confirme que ela chegou.
4. Recompile e execute os testes. A indexação é habilitada apenas com a combinação válida de flag e URL HTTPS.
5. Hospede em ambiente Next.js compatível, como Vercel ou servidor Node com HTTPS.
6. Confirme que contatos e links externos operam corretamente e que nenhum dado incorreto está visível.

Noindex não é controle de acesso. Para demonstrações remotas privadas, aplique autenticação ou acesso restrito na hospedagem. A demonstração não precisa de nenhuma chave. Não publique em nome do cliente sem autorização.

## GitHub Pages (demonstração)

O workflow .github/workflows/pages.yml publica a exportação estática (GITHUB_PAGES=true, NEXT_PUBLIC_BASE_PATH=/<nome-do-repositório>) em https://porcherm.github.io/<nome-do-repositório>/. A publicação mantém o modo demonstração (noindex). Para a versão oficial, siga a seção de publicação aprovada acima e defina um domínio autorizado.
