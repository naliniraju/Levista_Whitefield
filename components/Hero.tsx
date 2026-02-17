
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80" 
          alt="Cafe Interior"
          className="w-full h-full object-cover brightness-[0.7]"
        />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <p className="text-amber-400 font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in-up">Est. 2024 • CafeLevistaWhitefield</p>
        <h1 className="text-5xl md:text-8xl text-white mb-8 serif">
          Cafe <span className="italic font-normal text-amber-100">&</span> Levista
        </h1>
        <p className="text-lg md:text-xl text-zinc-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          More than a cafe. A sanctuary for the senses where every bean is a story and every cup is a masterpiece.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-amber-700 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105"
          >
            Explore Menu
          </button>
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg transition-all"
          >
            Our Philosophy
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
