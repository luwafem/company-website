// pages/ServiceDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { servicesData } from '../data/data';

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find(s => s.id === parseInt(id));

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-6">
        <div className="text-center">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 block">Error 404</span>
          <h1 className="text-4xl font-light text-slate-900 mb-8">Service Not Found</h1>
          <Link to="/services" className="text-xs font-bold uppercase tracking-[0.3em] border-b border-slate-900 pb-1">
            Return to Index
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb / Back Navigation */}
        <div className="mb-16">
          <Link to="/services" className="group text-[10px] uppercase tracking-[0.4em] text-slate-400 flex items-center hover:text-slate-900 transition-colors">
            <span className="mr-4 group-hover:-translate-x-2 transition-transform">←</span>
            Back to Capabilities
          </Link>
        </div>

        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 pb-16 border-b border-slate-100">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono text-slate-400 mb-6 block tracking-tighter">
              FACILITY_SPECIFICATION / 0{service.id}
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 leading-tight">
              {service.title.split(' ').map((word, i) => i === 1 ? <span key={i} className="italic font-medium">{word} </span> : word + ' ')}
            </h1>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="text-slate-500 text-lg font-light leading-relaxed italic">
              "{service.description}"
            </p>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Detailed Overview */}
          <div className="lg:col-span-7 space-y-16">
            <section>
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900 mb-8">Service Overview</h3>
              <p className="text-slate-600 text-lg font-light leading-relaxed">
                {service.details.overview}
              </p>
            </section>

            <section>
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900 mb-8">Strategic Approach</h3>
              <p className="text-slate-600 text-lg font-light leading-relaxed">
                {service.details.approach}
              </p>
            </section>

            <section>
              <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900 mb-8">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100 border border-slate-100">
                {service.details.benefits.map((benefit, index) => (
                  <div key={index} className="bg-white p-8 group hover:bg-slate-50 transition-colors">
                    <span className="text-[10px] font-mono text-slate-300 block mb-4">0{index + 1}</span>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Features & Sidebar CTA */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-32 space-y-12">
              <div>
                <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-900 mb-8">Included Features</h3>
                <ul className="space-y-4">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-4 text-xs text-slate-500 uppercase tracking-widest pb-4 border-b border-slate-50">
                      <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 p-10 text-white">
                <h4 className="text-lg font-light mb-4">Inquire about this service</h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-8 font-light">
                  Request a technical consultation or a site assessment for your facility in Nigeria.
                </p>
                <Link to="/contact">
                  <button className="w-full py-4 bg-white text-slate-900 text-[10px] uppercase tracking-widest font-bold hover:bg-slate-200 transition-colors">
                    Request Proposal
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Services - Minimalist footer grid */}
        <div className="mt-32 pt-16 border-t border-slate-100">
          <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-slate-400 mb-12">Next Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {servicesData
              .filter(s => s.id !== service.id)
              .slice(0, 3)
              .map(related => (
                <Link key={related.id} to={`/services/${related.id}`} className="group">
                  <span className="text-[10px] font-mono text-slate-300 mb-4 block">0{related.id}</span>
                  <h4 className="text-xl font-light text-slate-900 mb-2 group-hover:italic transition-all">
                    {related.title}
                  </h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">Explore service →</p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;