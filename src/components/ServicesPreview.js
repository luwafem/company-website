// components/ServicesPreview.js
import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPreview = ({ services }) => {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900 mb-6">
              Our <span className="italic font-medium">Core Expertise</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Tailored solutions for Nigeria's built environment—integrating management, 
              modeling, and technical excellence.
            </p>
          </div>
          <Link 
            to="/services" 
            className="text-xs uppercase tracking-[0.2em] font-bold border-b-2 border-slate-900 pb-1 hover:text-slate-500 hover:border-slate-300 transition-all duration-300"
          >
            View all services
          </Link>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-slate-100">
          {services.map(service => (
            <div 
              key={service.id} 
              className="group p-8 border-r border-b border-slate-100 hover:bg-slate-50 transition-colors duration-500"
            >
              {/* Service Icon/Number */}
              <div className="text-slate-300 group-hover:text-slate-900 transition-colors duration-500 mb-12">
                 <span className="text-sm font-mono tracking-tighter">0{service.id} /</span>
              </div>

              <h3 className="text-xl font-medium text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 h-20">
                {service.description}
              </p>
              
              {/* Feature List - Simplified */}
              <ul className="space-y-3 mb-10">
                {service.features.slice(0, 3).map((feature, index) => (
                  <li key={index} className="text-[11px] uppercase tracking-widest text-slate-400 flex items-center">
                    <span className="w-1 h-[1px] bg-slate-300 mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link 
                to={`/services/${service.id}`} 
                className="inline-block pt-4 text-xs font-bold tracking-widest group-hover:translate-x-2 transition-transform duration-300"
              >
                DISCOVER +
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;