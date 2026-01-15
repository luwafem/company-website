// components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { companyInfo } from '../data/data';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use this to toggle colors based on scroll state
  const textColor = scrolled ? 'text-slate-900' : 'text-white';
  const borderColor = scrolled ? 'border-slate-900' : 'border-white';
  const buttonHover = scrolled ? 'hover:bg-slate-900 hover:text-white' : 'hover:bg-white hover:text-slate-900';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-white py-4 shadow-sm' : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo - Switches from White to Dark */}
          <Link to="/" className={`flex items-baseline gap-1 transition-colors duration-500 ${textColor}`}>
            <span className="text-2xl font-bold tracking-tighter">
              {companyInfo.shortName}
            </span>
          </Link>
          
          {/* Desktop Links - Switch color based on scroll */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-500
                  ${isActive ? (scrolled ? 'text-slate-900' : 'text-white') : (scrolled ? 'text-slate-400 hover:text-slate-900' : 'text-white/60 hover:text-white')}
                `}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          
          {/* Button - Inverts colors on scroll */}
          <div className="hidden md:block">
            <Link to="/contact">
              <button className={`border px-6 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-all duration-500 ${borderColor} ${textColor} ${buttonHover}`}>
                Get a Quote
              </button>
            </Link>
          </div>
          
          {/* Mobile Toggle - Switch color */}
          <button 
            className={`md:hidden focus:outline-none transition-colors duration-500 ${textColor}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 flex flex-col items-end gap-1.5">
              <span className={`h-0.5 w-6 bg-current transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 w-4 bg-current transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 w-5 bg-current transition-all ${isOpen ? '-rotate-45 -translate-y-2 w-6' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Mobile Overlay - Stays white for readability */}
        <div className={`fixed inset-0 bg-white flex flex-col justify-center items-center transition-all duration-500 md:hidden z-[60] ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
           <button onClick={() => setIsOpen(false)} className="absolute top-8 right-6 text-slate-900 text-sm tracking-widest uppercase font-bold">Close</button>
          <div className="flex flex-col space-y-8 text-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="text-3xl font-light tracking-tighter text-slate-900"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;