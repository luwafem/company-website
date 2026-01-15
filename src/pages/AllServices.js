// pages/AllServices.js
import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/data';

const AllServices = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Minimalist Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 block mb-4">
            Our Capabilities
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 mb-8 leading-tight">
            Specialized <span className="italic font-medium text-slate-500">Solutions</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed">
            From technical MEP contracting to precision space modeling, we provide 
            comprehensive management for the Nigerian built environment.
          </p>
        </div>
        
        {/* Services List - Clean Grid & Typography */}
        <div className="grid grid-cols-1 gap-px bg-slate-100 border-y border-slate-100 mb-24">
          {servicesData.map((service, index) => (
            <div key={service.id} className="bg-white group transition-all duration-500 hover:bg-slate-50">
              <div className="py-16 md:py-20 flex flex-col lg:flex-row gap-12 lg:items-start">
                
                {/* Numbering & Index */}
                <div className="lg:w-1/6">
                  <span className="text-sm font-mono text-slate-300 group-hover:text-slate-900 transition-colors duration-500">
                    [ 0{index + 1} ]
                  </span>
                </div>

                {/* Main Content */}
                <div className="lg:w-2/6">
                  <h2 className="text-3xl font-light text-slate-900 mb-4 group-hover:translate-x-2 transition-transform duration-500">
                    {service.title}
                  </h2>
                  <p className="text-slate-500 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Features - Minimalist Tags */}
                <div className="lg:w-2/6">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-6">
                    Core Focus
                  </h4>
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {service.features.map((feature, i) => (
                      <span key={i} className="text-xs text-slate-600 flex items-center gap-2 italic">
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Link */}
                <div className="lg:w-1/6 flex lg:justify-end items-center">
                  <Link 
                    to={`/services/${service.id}`}
                    className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-slate-900 pb-1 hover:text-slate-400 hover:border-slate-200 transition-all"
                  >
                    Details +
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Custom Solution CTA - Minimalist High Contrast */}
        <div className="border border-slate-900 p-12 md:p-20 text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-6 tracking-tight">
            Seeking a <span className="italic">Customized Strategy</span>?
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto mb-12 font-light">
            Our team develops integrated facility management models tailored to your specific 
            operational scale and efficiency goals.
          </p>
          <Link to="/contact">
            <button className="bg-slate-900 text-white px-12 py-5 text-xs font-bold uppercase tracking-[0.3em] hover:bg-slate-800 transition-all">
              Request Proposal
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllServices;