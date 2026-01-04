
import React from 'react';

const Testimonials: React.FC = () => {
  const feedback = [
    { name: "Carlos M.", role: "CEO Incorporadora", text: "O método do João mudou nossa taxa de conversão no X1 de 15% para 42% em apenas 3 meses." },
    { name: "Amanda R.", role: "Diretora Comercial", text: "A visão de mindset que ele traz é o que separa os amadores dos fechadores de elite." }
  ];

  return (
    <section className="py-24 bg-accent/30 px-6">
      <div className="max-w-5xl mx-auto text-center reveal">
        <h2 className="text-3xl md:text-5xl font-montserrat font-black text-white mb-16 uppercase italic tracking-tighter">O que dizem os <span className="text-gold">Líderes</span></h2>
        <div className="grid md:grid-cols-2 gap-8">
          {feedback.map((f, i) => (
            <div key={i} className="glass-card p-10 text-left">
              <i className="fas fa-quote-left text-gold text-2xl mb-6"></i>
              <p className="text-light/70 text-lg italic mb-8 leading-relaxed">"{f.text}"</p>
              <div>
                <p className="text-white font-bold">{f.name}</p>
                <p className="text-gold/60 text-xs uppercase tracking-widest mt-1">{f.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
