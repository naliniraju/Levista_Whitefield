
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-50 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl mb-12 serif">Visit CafeLevistaWhitefield</h2>
          <div className="space-y-12">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-amber-800 font-bold mb-4">Location</h4>
              <p className="text-xl font-light text-zinc-600">
                124 CafeLevistaWhitefield<br />
                San Francisco, CA 94110
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-amber-800 font-bold mb-4">Opening Hours</h4>
              <ul className="text-zinc-600 font-light space-y-2">
                <li className="flex justify-between max-w-xs"><span>Mon – Fri</span> <span>07:00 – 19:00</span></li>
                <li className="flex justify-between max-w-xs"><span>Sat – Sun</span> <span>08:00 – 21:00</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-amber-800 font-bold mb-4">Say Hello</h4>
              <p className="text-xl font-light text-zinc-600">hello@artisanember.com</p>
              <p className="text-xl font-light text-zinc-600">+1 (415) 555-0123</p>
            </div>
          </div>
          
          <div className="mt-12 flex space-x-6">
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all">FB</a>
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all">IG</a>
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all">TW</a>
          </div>
        </div>
        
        <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl grayscale group hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=800&q=80" 
            alt="Cafe Map Placeholder"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
