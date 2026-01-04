import React from 'react';
import { getWhatsAppLink } from '../constants';

const WhatsAppButton: React.FC = () => {
  const whatsappLink = getWhatsAppLink();

  return (
    <a 
      href={whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-8 right-8 w-16 h-16 bg-[#25d366] text-white rounded-full flex items-center justify-center text-3xl shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-300 z-[9999]"
      aria-label="Contato via WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
    </a>
  );
};

export default WhatsAppButton;