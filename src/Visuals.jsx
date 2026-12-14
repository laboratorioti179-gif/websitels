import React from 'react';
import {ServiceGlyph} from './ServiceGlyph.jsx';
import {BrandSymbol} from './BrandSymbol.jsx';

export function HeroVisual(){return <div className="hero-visual" aria-hidden="true">
  <div className="hero-aura"/>
  <div className="orbital-stage">
  <div className="core"><div className="ls-fluid-halo"/><div className="ls-fluid-halo ls-fluid-halo-secondary"/><div className="core-inner"><BrandSymbol className="core-symbol"/><small>TECHNOLOGY</small></div></div>
  <div className="satellite sat-a"><ServiceGlyph name="automacoes" size={30}/><div><small>01 / CONECTAR</small><b>Automações</b></div><i/></div>
  <div className="satellite sat-b"><ServiceGlyph name="sistemas" size={30}/><div><small>02 / CONTROLAR</small><b>Sistemas</b></div><i/></div>
  <div className="satellite sat-c"><ServiceGlyph name="aplicativos" size={30}/><div><small>03 / APROXIMAR</small><b>Aplicativos</b></div><i/></div>
  <div className="satellite sat-d"><ServiceGlyph name="sites" size={30}/><div><small>04 / DESTACAR</small><b>Sites</b></div><i/></div>
  <div className="particle p1"/><div className="particle p2"/><div className="particle p3"/><div className="particle p4"/>
  </div><div className="visual-caption">ECOSSISTEMA DIGITAL <span>LS / 01</span></div>
</div>}
// The service illustrations are assembled by default. Process copy is only revealed on interaction.
const architecture = {
  automacoes: [['message','Cliente envia mensagem','Texto ou áudio pelo WhatsApp'],['spark','IA entende o pedido','Identifica a necessidade do cliente'],['workflow','Executa o processo','Consulta estoque, CRM ou agenda'],['check','Responde e registra','Retorno ao cliente e registro da operação']],
  sistemas: [['chart','Usuário acessa o painel','Consulta vendas e indicadores'],['layers','Sistema aplica as regras','Organiza processos e permissões'],['workflow','Integra ferramentas','Sincroniza informações e serviços'],['box','Atualiza os dados','Registros centralizados para gestão']],
  aplicativos: [['phone','Usuário abre o aplicativo','Navega pela interface'],['user','Seleciona uma função','Perfil, agenda ou serviço'],['bolt','App processa a ação','Executa a operação e integra APIs'],['shield','Sincroniza e confirma','Dados atualizados e retorno ao usuário']],
  sites: [['globe','Visitante acessa o site','Experiência em desktop ou mobile'],['code','Explora a marca','Conteúdo, design e navegação'],['search','Encontra a solução','Informações claras e chamadas à ação'],['message','Entra em contato','Conversão via WhatsApp ou outro canal']],
};
export function ServiceVisual({id,open}){
  const layers=architecture[id]||architecture.automacoes;
  return <div className={`flow-demo ${open?'flow-open':'flow-closed'}`} id={`flow-${id}`}>
    <div className="flow-stack" aria-hidden={!open}>
      {layers.map(([icon,title,description],i)=><div className="flow-layer" key={title} style={{'--i':i,'--z':4-i}}>
        <div className="flow-drift">
          <div className="flow-face"><div className="flow-liquid"/><span className="flow-emblem"><ServiceGlyph name={i===0?id:icon} size={57}/></span></div>
          <span className="flow-copy"><strong>{title}</strong><small>{description}</small></span>
        </div>
      </div>)}
    </div>
  </div>
}
