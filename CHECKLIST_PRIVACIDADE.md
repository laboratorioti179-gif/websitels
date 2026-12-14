# V8 — checklist de publicação e operação (14/12/2026)

**Minutas para revisão, não certificado de conformidade.** Preencher dados empresariais e revisar políticas com profissional jurídico antes de publicar. Site institucional, sem checkout e sem formulário, com encaminhamento voluntário para WhatsApp. A V8 não altera os contratos dos serviços.

## Antes de publicar
- Na Vercel → projeto → Settings → Environment Variables, cadastrar VITE_LS_LEGAL_NAME (razão social), VITE_LS_CNPJ, VITE_LS_ADDRESS (endereço comercial apto a atendimento), VITE_LS_EMAIL e VITE_LS_PRIVACY_EMAIL (canal monitorado). Não incluir segredos em variáveis VITE_. Se não houver CNPJ, revisar identificação legal correta com advogado; não inventar. A ausência dos campos faz com que eles não sejam exibidos; o site não deve ser considerado completo enquanto faltarem.
- Confirmar as práticas descritas nas minutas: atendimento, fornecedores efetivos, prazos de retenção por categoria, responsáveis, compartilhamentos, acesso e eliminação. Identificar encarregado ou canal adequado e publicar informações exigíveis. Avaliar contratos de tratamento, transferências internacionais (Resolução ANPD 19/2024), responsabilidades de controlador/operador, registros de tratamento, bases legais e prazos.
- Definir contrato e política comercial real para cada serviço: escopo, preço, cronograma, suporte, cancelamento, reembolso, recorrência, propriedade intelectual e regras de entrega. Não afastar direitos do consumidor por cláusula genérica de serviço personalizado. Registrar a aceitação e disponibilizar cópia do contrato.
- Conferir Vercel → Analytics, Speed Insights, integrações e scripts injetados, GTM, Meta Pixel, Google Ads, extensões/proxies e configurações do domínio. Não habilitar rastreamento sem atualizar inventário, política, base legal e mecanismo de consentimento prévio quando exigido. A V8 não contém scripts opcionais e CSP bloqueia origens externas por padrão. Não relaxar CSP sem revisar finalidade e riscos. Não há consentimento para futuros trackers.
- Direitos autorais: guardar prova de titularidade/licença do símbolo fornecido; guardar o vídeo original gerado no Gemini, termos aplicáveis à geração, autorização comercial e checagem de elementos de terceiros. Não declarar direitos exclusivos sobre geração IA sem base. Desenhos SVG/CSS produzidos para o projeto, sem banco de fotos externo identificado. Fontes externas removidas; não redistribuir fontes sem licença.
- Não publicar depoimentos, números, cases ou marcas de clientes sem comprovação e autorização quando necessária. Demonstrações são ilustrativas; não garantir resultado financeiro, SEO ou disponibilidade absoluta.

## Operação LGPD
- Não pedir CPF, endereço pessoal, dados sensíveis, senhas ou documentos na captação. Se futuramente houver formulário, limitar campos, explicar finalidade/base legal e retenção no ponto de coleta, deixar marketing opcional separado (sem caixas pré-marcadas), proteger dados e registrar consentimento quando aplicável. Não exigir aceite geral como condição de atendimento.
- Controlar acesso a WhatsApp, e-mail, GitHub e Vercel com MFA, permissões mínimas e revisão periódica; definir procedimento de incidentes, solicitações dos titulares, retenção e exclusão. Verificar obrigações de notificação à ANPD e titulares. Evitar dados reais de clientes nos demos e logs.
- Rever o aviso após qualquer mudança de fornecedor, script, formulário, armazenamento ou finalidade. Aplicar LGPD separadamente aos sistemas e aplicativos dos clientes.

## Testes antes de produção
- `npm install && npm run build`; publicar preview e abrir diretamente /privacidade /termos /cookies /reembolso /acessibilidade e atualizar cada URL; testar rodapé e navegação de volta.
- DevTools → Network e Application: primeira visita sem requisições a terceiros iniciadas pelo site; após fechar aviso, somente ls_privacy_v8 no armazenamento local gerado pelo app; apagar preferência e repetir. Validar cookies/headers efetivos do domínio e da plataforma. Conferir os headers CSP, X-Frame-Options, Permissions-Policy e erros de console.
- Testar teclado (Tab, Shift+Tab, Enter, Espaço, Escape), leitor de tela (NVDA/VoiceOver), foco não encoberto, menu mobile, todos os cards, botão pausar, prefer-reduced-motion, zoom 200%/400%, largura 320px, contraste inclusive sobre o vídeo, axe/Lighthouse e testes manuais. WCAG AA é meta, não resultado certificado. Testar também links externos e número do WhatsApp.

## Referências oficiais
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- ANPD cookies: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais
- CDC: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- Comércio eletrônico: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm
- Lei Brasileira de Inclusão: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm
- WCAG: https://www.w3.org/TR/WCAG22/
