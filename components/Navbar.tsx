import React, { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const whatsappLink = getWhatsAppLink();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 px-6 md:px-[8%] py-6 flex justify-between items-center ${isScrolled ? 'bg-primary/90 backdrop-blur-lg border-b border-gold/10 py-4 shadow-2xl' : 'bg-transparent'}`}>
      <div className="text-xl md:text-2xl font-montserrat font-black tracking-[0.2em] text-white cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        JOÃO <span className="text-gold">REBESQUINI</span>
      </div>
      
      <nav className="hidden md:flex items-center space-x-10">
        {['trajetoria', 'mentorias', 'palestras'].map((id) => (
          <button 
            key={id} 
            onClick={() => handleScrollTo(id)} 
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 hover:text-gold transition-all"
          >
            {id === 'trajetoria' ? 'Quem Sou' : id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
        <a 
          href={whatsappLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="ml-4 border border-gold/30 hover:border-gold text-gold px-8 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-gold/5"
        >
          Contato
        </a>
      </nav>

      <button className="md:hidden text-gold text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-primary z-[999] transition-transform duration-500 flex flex-col p-10 space-y-8 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="self-end text-gold text-3xl mb-10" onClick={() => setIsMenuOpen(false)}><i className="fas fa-times"></i></button>
        {['trajetoria', 'mentorias', 'palestras'].map((id) => (
          <button 
            key={id} 
            onClick={() => handleScrollTo(id)} 
            className="text-2xl font-black uppercase tracking-widest text-white border-b border-gold/10 pb-4 text-left"
          >
             {id === 'trajetoria' ? 'Quem Sou' : id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
        <a 
          href={whatsappLink} 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold text-primary p-6 text-center font-black uppercase tracking-widest"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
};

export default Navbar;