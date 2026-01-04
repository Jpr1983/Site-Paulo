import React from 'react';
import { getWhatsAppLink } from '../constants';

const Lectures: React.FC = () => {
  // Configura o link com a mensagem específica solicitada: "Ola! Quero contratar uma palestra!"
  const whatsappLink = getWhatsAppLink("Ola! Quero contratar uma palestra!");

  return (
    <section id="palestras" className="py-24 md:py-40 px-6 md:px-[10%] bg-primary relative scroll-mt-24 border-t border-gold/10">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 reveal">
          <span className="text-gold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">B2B & CORPORATIVO</span>
          <h2 className="text-4xl md:text-6xl font-montserrat font-black text-white mb-8">PALESTRAS <br /><span className="text-gradient-gold italic">TRANSFORMADORAS</span></h2>
          <p className="text-light/50 mb-12 text-lg leading-relaxed">Impacte sua convenção de vendas ou liderança com experiências que unem motivação real e práticas de execução.</p>
          <a href={whatsappLink} target="_blank" className="inline-flex items-center text-gold font-bold uppercase tracking-[0.2em] text-sm border-b-2 border-gold/20 hover:border-gold transition-all pb-2">
            SOLICITAR ORÇAMENTO <i className="fas fa-arrow-right ml-4"></i>
          </a>
        </div>
        <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 reveal">
          <div className="p-10 glass-card flex flex-col items-start">
            <div className="mb-6">
              <i className="fas fa-chart-line text-gold text-4xl"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-4 uppercase leading-tight">PERFORMANCE COMERCIAL</h4>
            <p className="text-light/40 text-sm">Foco em vendas, passo a passo de fechamento X! e superação de metas em mercados competitivos</p>
          </div>
          <div className="p-10 glass-card flex flex-col items-start">
            <div className="mb-6">
              <i className="fas fa-brain text-gold text-4xl"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-4 uppercase leading-tight">TRANSFORMAÇÃO HUMANA</h4>
            <p className="text-light/40 text-sm">A engenharia da mudança destravando o mindset para liderança, resiliência e foco no resultado</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lectures;