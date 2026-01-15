// components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { companyInfo } from '../data/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const services = [
    { name: 'Facility Management', path: '/services/1' },
    { name: 'Building Renovation', path: '/services/2' },
    { name: 'Space Modeling', path: '/services/3' },
    { name: 'MEP Contracting', path: '/services/4' },
  ];

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between mb-20 gap-16">
          
          {/* Brand Section */}
          <div className="max-w-xs">
            <h2 className="text-2xl font-bold tracking-tighter mb-6 text-slate-900">
              {companyInfo.shortName.toUpperCase()}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              Redefining the standards of Nigerian facility management through precision and architectural excellence.
            </p>
            <div className="flex space-x-6 mt-8">
              {['Instagram', 'LinkedIn', 'Twitter'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-slate-900 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          {/* Links Sections */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-900 font-bold mb-8">Capabilities</h4>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link to={service.path} className="text-xs text-slate-500 hover:text-slate-900 transition-colors">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-900 font-bold mb-8">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'Services', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link to={`/${item.toLowerCase()}`} className="text-xs text-slate-500 hover:text-slate-900 transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-slate-900 font-bold mb-8">Contact</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                {companyInfo.address}
              </p>
              <a href={`mailto:${companyInfo.email}`} className="text-xs text-slate-900 font-medium border-b border-slate-900 pb-0.5">
                {companyInfo.email}
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-slate-400">
            &copy; {currentYear} {companyInfo.shortName} — Built Environment Specialists
          </p>
          <p className="text-[10px] uppercase tracking-widest text-slate-400">
            Lagos • Abuja • Port Harcourt
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;