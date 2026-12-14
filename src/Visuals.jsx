import React, {useState} from 'react';
import {Icon} from './icons.jsx';
import {BrandSymbol} from './BrandSymbol.jsx';

export function HeroVisual(){return <div className="hero-visual" aria-hidden="true">
  <div className="hero-aura"/>
  <div className="orbital-stage">
  <div className="core"><div className="ls-fluid-halo"/><div className="ls-fluid-halo ls-fluid-halo-secondary"/><div className="core-inner"><BrandSymbol className="core-symbol"/><small>TECHNOLOGY</small></div></div>
  <div className="satellite sat-a"><Icon name="workflow"/><div><small>01 / CONECTAR</small><b>Automações</b></div><i/></div>
  <div className="satellite sat-b"><Icon name="layers"/><div><small>02 / CONTROLAR</small><b>Sistemas</b></div><i/></div>
  <div className="satellite sat-c"><Icon name="phone"/><div><small>03 / APROXIMAR</small><b>Aplicativos</b></div><i/></div>
  <div className="satellite sat-d"><Icon name="globe"/><div><small>04 / DESTACAR</small><b>Sites</b></div><i/></div>
  <div className="particle p1"/><div className="particle p2"/><div className="particle p3"/><div className="particle p4"/>
  </div><div className="visual-caption"><span className="status-dot"/> ECOSSISTEMA DIGITAL <span>LS / 01</span></div>
</div>}
// Camadas conceituais de arquitetura: cada serviço é uma composição distinta.
const architecture = {
  automacoes: [
    ['message','Entrada','WhatsApp, texto e áudio',['Mensagem','Áudio']],
    ['spark','Inteligência artificial','Interpretação e qualificação',['IA','Decisão']],
    ['workflow','Integrações','CRM, estoque e ferramentas',['CRM','Estoque']],
    ['chart','Resultado','Registro, resposta e relatórios',['Dados','Relatórios']],
  ],
  sistemas: [
    ['chart','Painel de gestão','Indicadores e operações',['Vendas','KPIs']],
    ['layers','Regras de negócio','Processos e controle de acesso',['Regras','Acessos']],
    ['workflow','Integrações','Comunicação entre sistemas',['API','Serviços']],
    ['box','Base de dados','Registros centralizados',['Clientes','Dados']],
  ],
  aplicativos: [
    ['phone','Interface mobile','Telas, navegação e experiência',['Android','iOS / Web']],
    ['user','Experiência do usuário','Perfil, agenda e serviços',['Perfil','Agenda']],
    ['bolt','Serviços do aplicativo','Notificações e operações',['Alertas','API']],
    ['shield','Dados e acesso','Autenticação e sincronização',['Login','Dados']],
  ],
  sites: [
    ['globe','Experiência visual','Design, conteúdo e animações',['Desktop','Mobile']],
    ['code','Interface responsiva','Componentes e interações',['UI','React']],
    ['search','Visibilidade digital','SEO e desempenho',['SEO','Performance']],
    ['message','Conversão','Contato e captação de clientes',['WhatsApp','Leads']],
  ],
};
export function ServiceVisual({id}){
  const [exploded,setExploded]=useState(true);
  const layers=architecture[id] || architecture.automacoes;
  return <div className="exploded-demo">
    <div className="exploded-toolbar"><div><small>ARQUITETURA DA SOLUÇÃO</small><strong>{exploded?'Vista explodida':'Vista integrada'}</strong></div><button type="button" className="exploded-toggle" aria-pressed={exploded} onClick={()=>setExploded(v=>!v)}><Icon name="layers" size={17}/>{exploded?'Montar':'Explodir'}</button></div>
    <div className={`exploded-stage ${exploded?'is-exploded':'is-assembled'}`} aria-label={exploded?'Quatro camadas separadas':'Quatro camadas reunidas'}>
      {layers.map(([icon,title,description,tags],i)=><div className="exploded-layer" key={title} style={{'--i':i,'--z':4-i}} aria-hidden={!exploded&&i!==0}>
        <div className="exploded-layer-face"><span className="exploded-icon"><Icon name={icon} size={25}/></span><div className="exploded-layer-copy"><small>CAMADA 0{i+1}</small><strong>{title}</strong><span>{description}</span></div><div className="exploded-tags" aria-hidden="true">{tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
      </div>)}
    </div>
    <div className="exploded-note" aria-live="polite"><span className="status-dot"/>{exploded?'4 camadas · 1 solução conectada':'Camadas integradas em uma única experiência'}</div>
  </div>
}
