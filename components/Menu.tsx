
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'coffee' | 'pastry' | 'brunch'>('all');

  const filteredItems = filter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-800 font-semibold tracking-widest uppercase text-sm block mb-4">The Selection</span>
          <h2 className="text-4xl md:text-5xl mb-8 serif">Curated for Connoisseurs</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['all', 'coffee', 'pastry', 'brunch'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-8 py-2 rounded-full border transition-all uppercase text-xs tracking-widest ${
                  filter === cat 
                    ? 'bg-amber-900 text-white border-amber-900' 
                    : 'border-zinc-200 text-zinc-500 hover:border-amber-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl mb-6 aspect-[4/3]">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-xl font-bold serif">{item.name}</h3>
                <span className="text-amber-800 font-medium">{item.price}</span>
              </div>
              <p className="text-zinc-500 text-sm font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
