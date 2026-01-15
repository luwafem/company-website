// components/Hero.js
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center bg-slate-900 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern architectural building" 
          className="w-full h-full object-cover opacity-40"
        />
        {/* Gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-4xl">
          {/* Subtle Tagline */}
          <span className="text-xs uppercase tracking-[0.3em] text-blue-300 font-medium mb-6 block">
            Lagos • Abuja • Port Harcourt
          </span>
          
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-[1.1]">
            Elevating the <br />
            <span className="font-semibold italic">Built Environment</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-xl leading-relaxed font-light">
            Specialized facility management and MEP solutions tailored for Nigeria’s most prestigious commercial and residential properties.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-8">
            <Link to="/services">
              <button className="bg-white hover:bg-slate-200 text-slate-900 px-10 py-4 rounded-sm text-sm font-bold transition-all duration-300">
                OUR SERVICES
              </button>
            </Link>
            <Link to="/projects" className="group text-sm font-medium flex items-center gap-3 py-4">
              <span className="tracking-widest">VIEW PROJECTS</span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>

        {/* Minimalist Stats Overlay */}
        <div className="flex flex-wrap gap-12 mt-24 pt-12 border-t border-white/10">
          <div>
            <p className="text-2xl font-light">15+</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Years</p>
          </div>
          <div>
            <p className="text-2xl font-light">ISO</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Certified</p>
          </div>
          <div>
            <p className="text-2xl font-light">24/7</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;