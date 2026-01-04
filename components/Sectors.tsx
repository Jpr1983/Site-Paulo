import React from 'react';

const Sectors: React.FC = () => {
  const sectors = ['SAÚDE', 'IMÓVEIS', 'INDÚSTRIA', 'SEGUROS', 'MERCADO FINANCEIRO', 'EVENTOS'];
  return (
    <div className="bg-[#05090f] py-16 border-y border-gold/5 overflow-hidden">
      <div className="px-6 md:px-[10%] flex flex-wrap justify-center items-center gap-10 md:gap-20">
        {sectors.map((s) => (
          <div key={s} className="text-[0.65rem] md:text-xs font-black tracking-[0.4em] text-light/20 hover:text-gold transition-colors duration-300">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sectors;