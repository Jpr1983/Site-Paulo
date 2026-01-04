
import React from 'react';

const SocialProof: React.FC = () => {
  const partners = ['SAÚDE', 'IMOBILIÁRIO', 'FINANCEIRO', 'TECNOLOGIA', 'EDUCACIONAL', 'VAREJO LUXO'];
  return (
    <div className="bg-primary py-12 border-b border-gold/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-gold/40 text-[10px] font-bold tracking-[0.5em] uppercase mb-8">Especialista em Fechamentos de Alto Ticket nos Setores</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all">
          {partners.map(p => (
            <span key={p} className="text-white font-black text-sm md:text-lg tracking-tighter">{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialProof;
