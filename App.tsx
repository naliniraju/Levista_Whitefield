
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Contact />
      </main>
      
      <footer className="py-12 bg-zinc-900 text-zinc-500 text-center px-6">
        <div className="max-w-7xl mx-auto border-t border-zinc-800 pt-12">
          <p className="text-xl serif text-white mb-4">CafeLevistaWhitefield</p>
          <p className="text-sm tracking-widest font-light">© 2024 CafeLevistaWhitefield CO. ALL RIGHTS RESERVED.</p>
          <div className="mt-8 flex justify-center space-x-6 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500">Terms of Service</a>
            <a href="#" className="hover:text-amber-500">Careers</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
