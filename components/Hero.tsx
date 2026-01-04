import React from 'react';
import { getWhatsAppLink } from '../constants';

const Hero: React.FC = () => {
  const whatsappLink = getWhatsAppLink();

  const handleScrollToMentorias = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('mentorias');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-[10%] hero-gradient overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center lg:items-end w-full gap-12 z-10 pt-32 lg:pt-40">
        <div className="w-full lg:w-3/5 lg:pb-32">
          <span className="block text-gold text-sm md:text-base font-bold tracking-[0.4em] uppercase mb-6 animate-pulse">
            Sales & Mindset Mentor
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-montserrat font-black text-white leading-[1.1] mb-8 tracking-tighter">
            A TÉCNICA ABRE PORTAS.<br />
            <span className="text-gradient-gold">O MINDSET</span> FECHA NEGÓCIOS.
          </h1>
          <p className="text-xl md:text-2xl text-light/60 max-w-2xl mb-12 leading-relaxed font-light">
            19 anos de linha de frente e liderança comercial em 6 grandes mercados com resultados expressivos. Domine a engenharia do fechamento X1 e a neurociência de alta performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-gold hover:bg-white text-primary text-center px-12 py-6 font-black uppercase tracking-[0.15em] transition-all duration-500 transform hover:-translate-y-2 shadow-[0_10px_30px_rgba(212,175,55,0.3)]">
              Destrave seus resultados
            </a>
            <a 
              href="#mentorias" 
              onClick={handleScrollToMentorias}
              className="inline-block border border-gold/30 hover:border-gold text-white text-center px-12 py-6 font-bold uppercase tracking-[0.15em] transition-all duration-500"
            >
              Ver Mentorias
            </a>
          </div>
        </div>
        <div className="w-full lg:w-2/5 relative flex justify-center lg:justify-end self-end">
          <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden border-x border-t border-gold/20 shadow-2xl group translate-y-8 lg:translate-y-12">
            <img 
              src="https://i.postimg.cc/4d956JWC/EU-SENTADO.jpg" 
              alt="João Rebesquini" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-all duration-700"></div>
          </div>
        </div>
      </div>
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] -z-0"></div>
    </section>
  );
};

export default Hero;