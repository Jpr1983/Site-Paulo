import React from 'react';

const About: React.FC = () => {
  return (
    <section id="trajetoria" className="py-24 md:py-40 px-6 md:px-[10%] bg-primary relative overflow-hidden scroll-mt-24">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 relative z-10">
        <div className="lg:w-1/2 group reveal">
          <div className="relative">
            <div className="absolute -inset-4 border border-gold/20 translate-x-6 translate-y-6 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700"></div>
            <img 
              src="https://i.postimg.cc/JzmxCVPr/EU.jpg" 
              alt="João Rebesquini - Experiência" 
              className="relative w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl" 
            />
            <div className="absolute -bottom-10 -right-10 bg-gold p-10 hidden md:block shadow-2xl z-20">
              <span className="block text-primary font-black text-6xl italic">+19</span>
              <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">Anos de Estrada</span>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 reveal">
          <span className="text-gold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">A História por trás do Método</span>
          <h2 className="text-4xl md:text-6xl font-montserrat font-black text-white mb-10 leading-[1.1]">
            DO FRONT AO <br /> <span className="text-gradient-gold italic font-extrabold text-5xl md:text-7xl">ESTRATEGISTA</span>
          </h2>
          <div className="space-y-8 text-light/70 leading-relaxed text-lg font-light">
            <p>Durante toda a minha trajetória, tanto como linha de frente ou líder comercial, onde as decisões precisaram ser rápidas e a pressao era máxima, ganhei a reputação de ser o especilista no fechamento x1. Mas essa maestria foi forjada em 19 anos de linha de frente, atravessando 6 dos setores mais desafiadores da economia.</p>
            <p>
              Minha abordagem une a <span className="text-white italic font-bold">Fisiologia da Performance</span> (baseada em neurociência) com o domínio da <span className="text-gold font-bold">PNL, Neurovendas e método DISC</span>, não ensino apenas a pedir o cartão; eu preparo o seu "equipamento biolófico" para dominar grandes negociações.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-gold font-black text-xl uppercase tracking-tighter">PILAR MENTAL</h4>
                <p className="text-xs uppercase tracking-widest text-light/40 mt-2">Reprogramação via PNL e Mindset de Elite</p>
              </div>
              <div>
                <h4 className="text-gold font-black text-xl uppercase tracking-tighter">PILAR BIOLÓGICO</h4>
                <p className="text-xs uppercase tracking-widest text-light/40 mt-2">Gestão de Stress e Fisiologia Comercial</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;