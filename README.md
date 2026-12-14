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

## V5 — Fundo cinematográfico e serviços interativos

- Removidos o formulário de contato, a faixa de serviços e o marcador decorativo da abertura, incluindo o convite “Explore a LS”. Todos os CTAs de contato levam ao WhatsApp oficial. Os CTAs nos cards incluem uma mensagem inicial específica.
- As antigas seções de soluções e experiências foram reunidas em quatro cards. Passe o mouse ou toque no card para separar as quatro camadas e revelar o processo. Toque novamente ou pressione Esc para recolher; pelo teclado, use Tab e Enter/Espaço no botão.
- O fundo é fixo. O tempo do vídeo é associado à posição de rolagem do documento inteiro: início no topo, último quadro no final, retrocesso ao subir. Não há autoplay nem bloqueio da rolagem. Sem vídeo, é exibido um circuito vetorial com efeito de aproximação. A preferência de movimento reduzido desativa a animação de fundo.

### Inserir o vídeo real

1. Gere uma tomada contínua de 20–30 segundos, 16:9, câmera avançando pelo interior de um robô. Consulte `PROMPT_VIDEO.txt`.
2. Exporte em MP4 H.264, preferencialmente 1080p, 30 FPS, sem áudio, com quadros-chave frequentes para favorecer a busca por tempo. Mantenha um tamanho razoável para celular e GitHub (preferencialmente 5–15 MB).
3. Nomeie o arquivo `circuito-robo.mp4` e coloque-o dentro de `public/`. Não é necessário alterar código. Opcionalmente, configure `VITE_LS_CIRCUIT_VIDEO` com uma URL HTTPS de um vídeo que aceite requisições por intervalo de bytes.
4. Execute `npm run dev`, teste a rolagem para baixo e para cima em desktop e celular, depois publique. O desempenho do controle por rolagem depende do arquivo, navegador, rede e frequência de quadros-chave.

Conversão opcional com FFmpeg (se instalado):

```bash
ffmpeg -i original.mp4 -vf "scale=1920:-2,fps=30" -c:v libx264 -preset medium -crf 23 -g 15 -keyint_min 15 -sc_threshold 0 -pix_fmt yuv420p -an -movflags +faststart public/circuito-robo.mp4
```

O vídeo real não está incluído no ZIP, pois ainda será produzido. O fallback vetorial é apenas uma prévia funcional, não uma renderização realista de robô.

## V6 — movimento de flutuação e vídeo integrado
- O vídeo enviado já está em `public/circuito-robo.mp4`, H.264, 1280×720, 24 fps, aproximadamente 10 s. Foi recodificado sem áudio, com keyframes a cada quatro quadros e faststart para facilitar o controle pela rolagem. O poster real está em `public/circuito-robo-poster.webp`.
- A câmera acompanha a rolagem em ambos os sentidos, com suavização temporal, limite de seeks e imagem alternativa caso o vídeo não carregue. Não há autoplay nem som.
- As quatro camadas dos serviços abrem em sequência e continuam flutuando suavemente enquanto abertas; ao fechar, a amplitude diminui e as camadas retornam à posição inicial. Hover, toque, clique e teclado mantêm o comportamento da V5.
- A V6 não exige dependências adicionais. Se `VITE_LS_CIRCUIT_VIDEO` estiver configurada na Vercel, ela tem prioridade sobre o MP4 local; remova-a para usar o vídeo incluído.

## V7 — tipografia e formas orgânicas

- Títulos em Manrope, textos em DM Sans, carregados pelo Google Fonts com fontes de sistema como fallback.
- Pictogramas vetoriais originais para os quatro serviços e suas etapas, também presentes na abertura.
- Discos circulares tridimensionais com superfície líquida animada. Ao explorar, os discos se separam e revelam as etapas ao lado, preservando a interação da V6.
- O vídeo, a paleta e os links de contato permanecem intactos.

## V8 — Privacidade e acessibilidade
Páginas legais em /privacidade, /termos, /cookies, /reembolso e /acessibilidade. Aviso com armazenamento local de preferência; sem scripts de tracking ou formulário. Configurar os dados oficiais de empresa na Vercel antes do deploy. O vídeo permanece local e as fontes usam fallback do sistema (sem Google Fonts externo). Veja CHECKLIST_PRIVACIDADE.md para revisão jurídica, copyright, fornecedores, dados e testes de lançamento. Não é certificação de conformidade.

### V10 — fundo cinematográfico no celular

Em telas até 850 px ou dispositivos de toque com ponteiro primário impreciso, o vídeo é apresentado por 160 quadros extraídos do MP4 original (16 quadros por segundo), em 20 folhas WebP locais. `src/MobileCircuit.jsx` controla o desenho em canvas conforme a rolagem, sem depender de autoplay ou de busca de vídeo pausado. As folhas são carregadas sob demanda e a memória de quadros é limitada. O desktop continua usando o MP4. A opção Pausar movimentos e a preferência do sistema por movimento reduzido continuam sendo respeitadas. Publique a pasta `public/circuito-frames` junto com os arquivos de código; ela é necessária para o fundo móvel. O aviso de privacidade, as configurações jurídicas e os demais componentes permanecem inalterados.
