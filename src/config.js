// WhatsApp oficial da LS; e-mail e Instagram podem ser configurados na Vercel.
export const company = {
  name: 'LS Tecnologia',
  legalName: (import.meta.env.VITE_LS_LEGAL_NAME || '').trim(),
  cnpj: (import.meta.env.VITE_LS_CNPJ || '').trim(),
  address: (import.meta.env.VITE_LS_ADDRESS || '').trim(),
  privacyEmail: (import.meta.env.VITE_LS_PRIVACY_EMAIL || '').trim(),
  whatsapp: '5511988241182',
  email: (import.meta.env.VITE_LS_EMAIL || '').trim(),
  instagram: (import.meta.env.VITE_LS_INSTAGRAM || '').trim(),
};
export const services = [
  { id: 'automacoes', number:'01', title:'Automações', label:'AUTOMAÇÃO & IA', icon:'workflow', headline:'Menos tarefas. Mais negócio.', description:'Automatizamos processos repetitivos e conectamos ferramentas para que sua empresa ganhe tempo, organização e agilidade.', features:['Atendimento e qualificação de leads pelo WhatsApp','Controle de estoque e registros de vendas','Integrações, relatórios e inteligência artificial'], demo:'Um atendimento que não para', caption:'Exemplo de automação de atendimento e vendas.' },
  { id: 'sistemas', number:'02', title:'Sistemas', label:'SOFTWARE PERSONALIZADO', icon:'layers', headline:'Sua operação, sob controle.', description:'Desenvolvemos sistemas sob medida para centralizar dados, simplificar rotinas e transformar informações em decisões.', features:['Painéis de gestão e indicadores','Controle de clientes, vendas e operações','Acessos, integrações e fluxos personalizados'], demo:'Gestão em uma única tela', caption:'Exemplo de painel gerencial personalizado.' },
  { id: 'aplicativos', number:'03', title:'Aplicativos', label:'EXPERIÊNCIAS MOBILE', icon:'phone', headline:'Seu negócio na palma da mão.', description:'Criamos experiências digitais que aproximam empresas e clientes, com interfaces intuitivas e funcionalidades pensadas para cada rotina.', features:['Aplicativos e plataformas web responsivas','Áreas de clientes e experiências personalizadas','Notificações e integração com sistemas'], demo:'Uma experiência que acompanha você', caption:'Exemplo conceitual de aplicativo de serviços.' },
  { id: 'sites', number:'04', title:'Sites', label:'DESIGN & PRESENÇA DIGITAL', icon:'globe', headline:'A primeira impressão importa.', description:'Criamos sites profissionais e experiências cinematográficas que valorizam sua marca, apresentam seus serviços e facilitam a chegada de novos clientes.', features:['Sites institucionais e landing pages','Design personalizado e responsivo','Estrutura para SEO e conversão'], demo:'Uma marca que merece ser vista', caption:'Exemplo conceitual de site premium.' },
];
