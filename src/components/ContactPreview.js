// components/ContactPreview.js
import React from 'react';
import { Link } from 'react-router-dom';

const ContactPreview = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="border-y border-slate-900 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 block mb-6">
              Next Steps
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-slate-900 leading-[1.1]">
              Ready to <span className="italic font-medium">redefine</span> <br /> 
              your built environment?
            </h2>
            <p className="mt-8 text-slate-500 text-lg font-light max-w-md">
              Engage our expertise for a comprehensive facility assessment and precision-led management strategy.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <Link to="/contact">
              <button className="bg-slate-900 text-white hover:bg-slate-800 px-12 py-6 text-xs font-bold uppercase tracking-[0.3em] transition-all duration-300 rounded-none">
                Request Consultation
              </button>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">Or email us at</span>
              <a href="mailto:info@company.com" className="text-sm font-medium border-b border-slate-900">
                info@company.com
              </a>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;