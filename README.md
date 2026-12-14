# LS Tecnologia — site cinematográfico

Projeto React + Vite, com CSS autoral e animações, sem bibliotecas visuais externas. O símbolo oficial LS está em public/ls-symbol.webp. Os quatro exemplos visuais são demonstrações conceituais, não produtos conectados a dados reais.

## Rodar no computador

Requisitos: Node.js 20.19+ (recomendado Node 22 LTS) e Git.

Abra esta pasta no VS Code e execute:

```bash
npm install
npm run dev
```

Acesse o endereço local exibido pelo terminal. Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Configurar contato

O WhatsApp oficial está configurado em `src/config.js` como `5511988241182`. O botão Vamos conversar abre diretamente a conversa. Para configurar e-mail ou Instagram opcionais, copie `.env.example` para `.env.local` ou adicione `VITE_LS_EMAIL` e `VITE_LS_INSTAGRAM` na Vercel. O formulário compõe uma mensagem para o WhatsApp; não há backend nem coleta de dados neste projeto.

## GitHub

Crie um repositório vazio no GitHub e use a URL dele:

```bash
 git init
 git add .
 git commit -m "Site LS Tecnologia"
 git branch -M main
 git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
 git push -u origin main
```

## Vercel

Importe o repositório em Add New > Project. O preset é Vite; build `npm run build`, saída `dist`. Cadastre as variáveis de contato antes do deploy. `vercel.json` já define o build.

## Onde editar

- `src/config.js`: serviços e configuração de contatos.
- `src/App.jsx`: seções, textos, menu, formulário, FAQ.
- `src/Visuals.jsx`: animação principal e quatro demonstrações.
- `src/styles.css`: paleta azul, animações e responsividade.
- `public/favicon.svg`: ícone provisório.
- `index.html`: SEO inicial e metadados.

As imagens e telas são construídas em CSS/SVG/React, sem downloads ou fontes de terceiros. As animações respeitam a preferência de movimento reduzido. Antes da publicação, revise os textos, substitua o logotipo provisório pela marca oficial e configure os contatos.

## V4
- WhatsApp oficial: https://wa.me/5511988241182 (configuração fixa, inclusive no botão do menu).
- Remoção de grades, órbitas, divisórias e contornos decorativos.
- Vistas explodidas interativas em CSS para os quatro serviços.
