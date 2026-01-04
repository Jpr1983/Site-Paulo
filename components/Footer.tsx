import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 md:px-[10%] bg-primary border-t border-gold/5 text-center relative overflow-hidden">
      {/* Glow de fundo para destacar a área social */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold/5 rounded-full blur-[80px] -z-0"></div>
      
      <div className="relative z-10">
        <div className="text-2xl font-montserrat font-black tracking-[0.2em] text-white mb-12">
          JOÃO <span className="text-gold">REBESQUINI</span>
        </div>
        
        <div className="flex justify-center mb-16">
          <a 
            href="https://www.instagram.com/joaorebesquini" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group relative flex flex-col items-center justify-center"
          >
            {/* Efeito de anel pulsante no hover mantido para o ícone */}
            <div className="absolute inset-0 bg-gold/20 rounded-full scale-150 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="w-24 h-24 rounded-full border-2 border-gold/30 flex items-center justify-center text-gold group-hover:text-primary group-hover:bg-gold group-hover:border-gold transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transform group-hover:scale-110 active:scale-95 mb-6">
              <i className="fab fa-instagram text-5xl"></i>
            </div>
            
            {/* Label agora permanentemente visível */}
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-gold transition-all duration-500 whitespace-nowrap">
              @joaorebesquini
            </span>
          </a>
        </div>
        
        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-12"></div>
        
        <p className="text-light/20 text-[10px] tracking-[0.5em] uppercase">
          © {new Date().getFullYear()} João Rebesquini Mastery. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;