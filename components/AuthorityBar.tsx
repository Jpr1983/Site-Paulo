import React from 'react';

const AuthorityBar: React.FC = () => {
  const sectors = [
    'SAÚDE', 'IMÓVEIS', 'INDÚSTRIA', 'SEGUROS', 'MERCADO FINANCEIRO', 'EVENTOS',
    'SAÚDE', 'IMÓVEIS', 'INDÚSTRIA', 'SEGUROS', 'MERCADO FINANCEIRO', 'EVENTOS'
  ];

  return (
    <div className="bg-graphite py-10 border-y border-white/5 overflow-hidden">
      <div className="carousel-track">
        {sectors.map((s, idx) => (
          <div key={idx} className="flex items-center justify-center w-[300px] shrink-0">
            <span className="text-white/20 font-black text-sm md:text-base tracking-[0.5em] hover:text-gold transition-colors duration-500">
              {s}
            </span>
            <span className="mx-8 text-gold/20 font-light">|</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuthorityBar;