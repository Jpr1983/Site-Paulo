import React from 'react';

const NavigationHub: React.FC = () => {
  const pillars = [
    { title: 'Trajetória', id: 'trajetoria', icon: 'fa-route', desc: '19 anos de experiência real' },
    { title: 'Mentorias', id: 'mentorias', icon: 'fa-users-gear', desc: 'Aceleração individual e em grupo' },
    { title: 'Palestras', id: 'palestras', icon: 'fa-microphone-lines', desc: 'Impacto para corporações' }
  ];

  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-primary relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-[10%] grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((item) => (
          <a 
            key={item.id} 
            href={`#${item.id}`} 
            onClick={(e) => handleScroll(e, item.id)}
            className="group glass-card p-12 flex flex-col items-center text-center hover:border-gold transition-all duration-500"
          >
            <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center mb-8 group-hover:bg-gold transition-all duration-500">
              <i className={`fas ${item.icon} text-gold text-2xl group-hover:text-primary transition-all duration-500`}></i>
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-4">{item.title}</h3>
            <p className="text-light/40 text-sm font-light uppercase tracking-tighter">{item.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default NavigationHub;