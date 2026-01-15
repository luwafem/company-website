// pages/Contact.js
import React, { useState } from 'react';
import { companyInfo } from '../data/data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Inquiry received. An expert will be in touch shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const inputClasses = "w-full bg-transparent border-b border-slate-200 py-4 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-slate-900 transition-colors duration-300 font-light";

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 block mb-4">Connection</span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 mb-8 leading-tight">
            Start a <span className="italic font-medium">Dialogue</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            Whether you are planning a new development or optimizing an existing facility, 
            our technical consultants are ready to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Contact Form - Minimalist Line Style */}
          <div className="lg:col-span-7">
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900 mb-12">Project Inquiry Form</h2>
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <input 
                  type="text" name="name" placeholder="FULL NAME"
                  value={formData.name} onChange={handleChange}
                  className={inputClasses} required 
                />
                <input 
                  type="email" name="email" placeholder="EMAIL ADDRESS"
                  value={formData.email} onChange={handleChange}
                  className={inputClasses} required 
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <input 
                  type="tel" name="phone" placeholder="PHONE NUMBER"
                  value={formData.phone} onChange={handleChange}
                  className={inputClasses} required 
                />
                <select 
                  name="service" value={formData.service} onChange={handleChange}
                  className={`${inputClasses} appearance-none cursor-pointer`} required
                >
                  <option value="" disabled>SELECT SERVICE INTEREST</option>
                  <option value="facility-management">Facility Management</option>
                  <option value="renovation">Building Renovation</option>
                  <option value="space-modeling">Space Modeling</option>
                  <option value="mep">MEP Contracting</option>
                </select>
              </div>
              
              <textarea 
                name="message" placeholder="TELL US ABOUT YOUR PROJECT"
                value={formData.message} onChange={handleChange}
                rows="5" className={inputClasses} required
              ></textarea>
              
              <button 
                type="submit"
                className="group flex items-center gap-6 text-[10px] uppercase tracking-[0.4em] font-bold text-slate-900 hover:text-slate-500 transition-all duration-300"
              >
                Send Message 
                <span className="w-12 h-[1px] bg-slate-900 group-hover:w-20 group-hover:bg-slate-500 transition-all"></span>
              </button>
            </form>
          </div>

          {/* Sidebar - Technical Info */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-16">
            
            <div className="border-l border-slate-100 pl-8">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6">Headquarters</h3>
              <p className="text-slate-500 font-light leading-relaxed uppercase text-xs tracking-widest">
                {companyInfo.address}
              </p>
            </div>

            <div className="border-l border-slate-100 pl-8">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6">Direct Channels</h3>
              <p className="text-slate-500 font-light text-sm mb-2">{companyInfo.phone}</p>
              <p className="text-slate-900 font-medium text-sm">{companyInfo.email}</p>
            </div>

            <div className="border-l border-slate-100 pl-8">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6">Operational Hours</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-[11px] uppercase tracking-tighter">
                  <span className="text-slate-400 italic">Mon — Fri</span>
                  <span className="text-slate-900 font-mono">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-[11px] uppercase tracking-tighter">
                  <span className="text-slate-400 italic">Saturday</span>
                  <span className="text-slate-900 font-mono">09:00 - 16:00</span>
                </div>
                <div className="pt-4 border-t border-slate-50">
                  <span className="text-[9px] bg-slate-900 text-white px-2 py-1 uppercase tracking-[0.2em]">24/7 Emergency Response</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;