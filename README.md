# EDIVA

Site da EDIVA com cadastro e autenticação de alunos, cursos, progresso, questionários e certificados. O frontend usa React e Vite; a API Node.js usa SQLite para persistir as contas e o progresso.

## Rodar localmente

Requer Node.js `^20.19.0` ou `>=22.12.0`.

```bash
npm install
npm run dev
```

O comando inicia o frontend e a API. Abra o endereço que o Vite mostrar, normalmente `http://localhost:5173`. As requisições `/api` são encaminhadas à API local na porta `8787`.

O banco é criado em `Ediva/data/ediva.sqlite`. Para configurar outro caminho, copie `Ediva/.env.example` para `Ediva/.env` e altere `EDIVA_DB_PATH`.

## Rotas de conta

- Em `/cadastro` ou `/entrar`, o aluno usa o botão **Continuar com o Google** com uma conta Gmail no servidor público.
- Quando o cadastro por senha estiver habilitado, `/confirmar-email` recebe o link de confirmação.
- Em `/conta`, o aluno encontra seus dados, cursos e progresso e pode encerrar a sessão.
- Em `/privacidade`, o aluno consulta como seus dados são tratados.
- Em `/comprar`, o aluno escolhe o curso ou o combo e acompanha a confirmação do pagamento.

As senhas são armazenadas com Argon2id. A sessão usa cookie `HttpOnly`, `SameSite=Lax` e, em produção, `Secure`. O banco guarda o hash do token de sessão, não o token original.

Após entrar, o cabeçalho do site mostra “Olá, [primeiro nome]”. Na primeira entrada com o mesmo Gmail de um cadastro existente, o sistema vincula a conta e preserva o progresso. Se o cadastro antigo ainda estiver sem confirmação de endereço, o aluno precisa informar a senha anterior para concluir o vínculo. Para ajuda com acesso, o aluno pode contatar `edivacursos@gmail.com`.

O modo de desenvolvimento permite testar o cadastro por senha. Para testar a confirmação por e-mail, configure um servidor SMTP de teste e um banco descartável.

## Preparar publicação

O site completo usa dois endereços: o GitHub Pages publica as páginas de apresentação e o catálogo; uma hospedagem Node publica toda a área do aluno, os PDFs, os vídeos e a API no mesmo domínio. Os links de entrar, criar conta e acessar os cursos encaminham o aluno ao servidor. Assim, login, progresso, avaliações e certificados usam a mesma origem e mantêm os cookies atuais.

### Área do aluno no Render

O `render.yaml` prepara um serviço Node no plano `0.5c-512mb`, com um disco persistente de 1 GB para o SQLite. Essa configuração exige um plano pago compatível com disco; confira e aprove os custos na conta do Render antes de criar o serviço. O arquivo não configura um domínio comprado: a instalação inicial usa o endereço HTTPS `onrender.com` fornecido pelo Render.

1. Conecte o repositório ao Render e revise o Blueprint `render.yaml`.
2. Forneça o conteúdo do arquivo privado `Ediva/data/course-answer-keys.json` na variável secreta `EDIVA_COURSE_ANSWER_KEYS_JSON` solicitada durante a configuração. Não envie o arquivo ao GitHub. Como alternativa, forneça um arquivo privado no servidor e configure `EDIVA_COURSE_ANSWER_KEYS_PATH`.
3. O serviço usa `npm ci --include=dev && npm run build` para compilar e `npm start` para iniciar. O banco fica em `/var/data/ediva.sqlite` no disco persistente.
4. A API usa a URL HTTPS da área do aluno em `EDIVA_PUBLIC_APP_URL` ou, no Render, em `RENDER_EXTERNAL_URL`. `EDIVA_ALLOWED_ORIGINS`, quando definida, tem prioridade e aceita origens separadas por vírgula. Em outra hospedagem, configure `NODE_ENV=production` e `EDIVA_DB_PATH` em armazenamento persistente.
5. `VITE_PUBLIC_SITE_URL=https://christiancode95.github.io/Ediva/` faz os links públicos da área do aluno voltarem ao Pages. Esse valor é público e faz parte do build. Gabaritos e segredos nunca devem usar nomes começando com `VITE_`.

O servidor usa `PORT` fornecida pela hospedagem e escuta em `0.0.0.0`. Faça cópias de segurança do volume. O `render.yaml` mantém a leitura do IP encaminhado pelo proxy Cloudflare do Render; em outra hospedagem, configure confiança em proxy somente conforme a infraestrutura usada.

### Login com o Google e Mercado Pago

1. No Google Cloud, configure a tela de consentimento para usuários externos e crie uma credencial OAuth do tipo **Aplicativo da Web**. Registre a URL HTTPS da área do aluno seguida de `/api/auth/google/callback` como URI de redirecionamento autorizada. Preencha `EDIVA_GOOGLE_CLIENT_ID` e `EDIVA_GOOGLE_CLIENT_SECRET` no painel da hospedagem e use `EDIVA_GOOGLE_AUTH_REQUIRED=true`. Teste com seu Gmail e disponibilize o aplicativo OAuth ao público quando for lançar. [Login com Google por OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)
2. No Mercado Pago, crie uma integração Checkout Pro e habilite o evento **Pagamentos** nos webhooks. Use `https://seu-servidor/api/payments/webhook` como endereço de notificação. O endereço precisa usar a origem pública da área do aluno. [Notificações do Checkout Pro](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-preferences/payment-notifications)
3. Em uma instalação de testes, use um banco separado e configure `EDIVA_PAYMENTS_MODE=test`. Preencha `EDIVA_MP_ACCESS_TOKEN`, `EDIVA_MP_WEBHOOK_SECRET` e `EDIVA_MP_COLLECTOR_ID` com os dados de teste do Mercado Pago. Valide o checkout, a notificação e a liberação do curso. Para receber valores reais, configure `EDIVA_PAYMENTS_MODE=production` com as credenciais do vendedor de produção. [Compras de teste do Mercado Pago](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-preferences/integration-test/test-purchases)
4. Para receber por Pix, cadastre uma chave Pix na conta vendedora do Mercado Pago. Os cursos de 20 horas são gratuitos. A compra de um curso de 40 horas custa R$ 49,90 e o combo de três cursos de 40 horas custa R$ 119,90. O Checkout Pro apresenta os meios disponíveis conforme a conta e o pagamento. [Pix no Checkout Pro](https://www.mercadopago.com.br/developers/pt/docs/prestashop/payment-configuration/checkout-pro?scope=prod)

O servidor verifica o pagamento no Mercado Pago antes de liberar o curso. O aluno pode acompanhar o pedido em `/comprar`. Os PDFs e vídeos são entregues por rotas autenticadas. Para manter os arquivos pagos fora do acesso público, coloque os materiais em armazenamento privado antes do lançamento. `EDIVA_MATERIALS_PATH` permite apontar para outra pasta com a mesma estrutura de `Ediva/src/Cursos`. Cópias já publicadas em histórico ou repositórios abertos continuam acessíveis por esses canais.

### Páginas públicas no GitHub Pages

Depois de confirmar que a área do aluno está online, crie a variável de repositório `STUDENT_APP_URL` em Settings → Secrets and variables → Actions → Variables, com o endereço HTTPS real do servidor, sem credenciais. Ela é usada no build como `VITE_STUDENT_APP_URL` para gerar os links de acesso aos cursos.

Em Settings → Pages, escolha GitHub Actions como origem. Execute o workflow `Publicar EDIVA no GitHub Pages` manualmente em Actions após configurar `STUDENT_APP_URL`. Para uma URL pública, o workflow verifica se a API responde e se o servidor declara o login obrigatório pelo Google e o checkout de produção habilitados. A validação do login e de uma compra com os provedores deve ocorrer na própria instalação. O build usa a base `/Ediva/` para o catálogo, e a área do aluno entrega os materiais.

Para validar o servidor localmente com a API ativa, use `npm run preview` após `npm run build`. A preparação dos arquivos e do workflow não cria serviços nem confirma uma publicação.

## Conferir o código

```bash
npm run lint
npm run build
```
