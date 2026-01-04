import React from 'react';
import { getWhatsAppLink } from '../constants';

const Mentorships: React.FC = () => {
  const individualLink = getWhatsAppLink("Quero saber mais sobre mentoria individual.");
  const collectiveLink = getWhatsAppLink("Quero saber mais sobre mentoria coletiva.");

  return (
    <section id="mentorias" className="py-24 md:py-40 px-6 md:px-[10%] bg-accent relative overflow-hidden border-t border-gold/10 scroll-mt-24">
      <div className="text-center mb-24 reveal">
        <span className="text-gold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">Aceleração de Resultados</span>
        <h2 className="text-4xl md:text-7xl font-montserrat font-black text-white mb-4 uppercase tracking-tighter">
          METODOLOGIAS DE <span className="text-gradient-gold italic">MENTORIA</span>
        </h2>
        <p className="text-light/60 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
          Escolha o nível de acompanhamento necessário para alcançar o success desejado
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Individual */}
        <div className="glass-card p-12 md:p-16 flex flex-col h-full bg-[#0d151f] reveal">
          <div className="mb-10">
            <h3 className="text-3xl font-montserrat font-black text-white uppercase">INDIVIDUAL</h3>
            <span className="text-gold italic font-black text-4xl block mb-6 uppercase tracking-tight">TAILOR-MADE</span>
            <p className="text-white text-base font-light leading-relaxed mb-4">
              Uma cirurgia no seu processo comercial. Esqueça fórmulas prontas, aqui eu entro no seu campo de batalha para um ajuste fino e personalizado.
            </p>
          </div>
          <ul className="space-y-6 mb-12 flex-grow">
            {[
              'Engenharia de Scripts X1', 
              'Neurociência do Fechamento', 
              'Gestão de Mindset Comercial', 
              'Acesso Direto ao meu Whatsapp Pessoal'
            ].map(item => (
              <li key={item} className="flex items-start text-light/70 font-light group">
                <div className="mt-2 mr-4">
                  <i className="fas fa-diamond text-gold text-[8px] transition-transform group-hover:scale-150 duration-300"></i>
                </div>
                {item}
              </li>
            ))}
          </ul>
          <a href={individualLink} target="_blank" className="block w-full text-center py-6 bg-gold text-primary font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl">
            Aplicar Agora
          </a>
        </div>

        {/* Coletiva */}
        <div className="glass-card p-12 md:p-16 flex flex-col h-full bg-[#0d151f] reveal">
          <div className="mb-10">
            <h3 className="text-3xl font-montserrat font-black text-white uppercase">SALES MINDSET</h3>
            <span className="text-gold italic font-black text-4xl block mb-6 uppercase tracking-tight">O CICLO</span>
            <p className="text-white text-base font-light leading-relaxed mb-4">
              Domine o método passo a passo e conecte-se com um grupo de elite que busca o mesmo topo que você, inteligência coletiva e estratégia de guerra.
            </p>
          </div>
          <ul className="space-y-6 mb-12 flex-grow">
            {[
              'Imersão em Neurovendas e Persuasão', 
              'Networking de Alto Nível', 
              'Módulos de Reprogramação de Identidade', 
              'Hot-seat para Fechamentos'
            ].map(item => (
              <li key={item} className="flex items-start text-light/70 font-light group">
                <div className="mt-1 mr-4">
                  <i className="fas fa-arrow-right text-gold text-xs transition-transform group-hover:translate-x-1 duration-300"></i>
                </div>
                {item}
              </li>
            ))}
          </ul>
          <a href={collectiveLink} target="_blank" className="block w-full text-center py-6 border border-gold text-gold font-black uppercase tracking-widest hover:bg-gold hover:text-primary transition-all">
            Lista de Espera
          </a>
        </div>
      </div>
    </section>
  );
};

export default Mentorships;