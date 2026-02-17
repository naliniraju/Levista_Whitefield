
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80" 
            alt="Barista at work"
            className="rounded-2xl shadow-2xl relative z-10"
          />
          <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-amber-100 -z-10 rounded-2xl"></div>
        </div>
        
        <div>
          <span className="text-amber-800 font-semibold tracking-widest uppercase text-sm block mb-4">Our Heritage</span>
          <h2 className="text-4xl md:text-5xl mb-6 serif leading-tight">Roasting with Passion, Serving with Heart.</h2>
          <div className="space-y-6 text-zinc-600 leading-relaxed font-light">
            <p>
              Founded by a group of specialty coffee enthusiasts, CafeLevistaWhitefield began with a simple mission: to bridge the gap between farm and cup. We source only the finest single-origin beans, roasting them in small batches to preserve their unique profiles.
            </p>
            <p>
              Our space is designed to be your third home—a place between work and family where you can find inspiration, community, or a moment of quiet reflection over the perfect pour-over.
            </p>
          </div>
          <div className="mt-10 flex gap-12 border-t border-zinc-200 pt-8">
            <div>
              <p className="text-3xl serif font-bold text-amber-900">12+</p>
              <p className="text-sm uppercase tracking-wider text-zinc-500">Unique Blends</p>
            </div>
            <div>
              <p className="text-3xl serif font-bold text-amber-900">100%</p>
              <p className="text-sm uppercase tracking-wider text-zinc-500">Ethical Source</p>
            </div>
            <div>
              <p className="text-3xl serif font-bold text-amber-900">4</p>
              <p className="text-sm uppercase tracking-wider text-zinc-500">Master Roasters</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
