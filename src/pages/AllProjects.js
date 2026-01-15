// pages/AllProjects.js
import React from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/data';

const AllProjects = () => {
  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header: Minimalist & Bold */}
        <div className="max-w-4xl mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 block mb-4">
            Archive
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 mb-8 leading-tight">
            Our <span className="italic font-medium">Build</span> History
          </h1>
          <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            A curated selection of facility management, restoration, and mechanical 
            engineering projects delivered across Nigeria's urban landscapes.
          </p>
        </div>
        
        {/* Projects Grid: Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-32">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              className={`group relative overflow-hidden bg-slate-100 ${
                index % 3 === 0 ? 'lg:col-span-8' : 'lg:col-span-4'
              }`}
            >
              <Link to={`/projects/${project.id}`}>
                {/* Image with slower transition */}
                <div className="aspect-[16/10] md:aspect-auto md:h-[500px] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  />
                </div>
                
                {/* Overlay Text: Visible on hover or simplified mobile view */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                  <span className="text-[10px] uppercase tracking-widest mb-2 font-mono">
                    {project.category} / {project.completionDate}
                  </span>
                  <h2 className="text-2xl font-light italic">{project.title}</h2>
                </div>

                {/* Always visible technical label below image */}
                <div className="pt-6 flex justify-between items-start border-t border-slate-100 mt-2">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">{project.title}</h3>
                    <p className="text-[11px] text-slate-400 uppercase mt-1 tracking-wider">{project.location}</p>
                  </div>
                  <span className="text-[10px] font-mono text-slate-300">0{project.id}</span>
                </div>
              </Link>
            </div>
          ))}

          {/* Minimalist Placeholder for "Coming Soon" */}
          <div className="lg:col-span-4 border border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center group hover:border-slate-400 transition-colors">
            <span className="text-[10px] font-mono text-slate-300 mb-4 block">NEXT_PHASE</span>
            <h3 className="text-lg font-light text-slate-400 group-hover:text-slate-900 transition-colors">
              New Infrastructure <br /> In Development
            </h3>
            <div className="mt-6 w-8 h-[1px] bg-slate-200 group-hover:w-16 transition-all duration-500"></div>
          </div>
        </div>
        
        {/* Footer CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between py-16 border-y border-slate-100">
          <p className="text-slate-500 font-light mb-8 md:mb-0">
            Seeking detailed technical documentation for a specific project?
          </p>
          <Link to="/contact">
            <button className="border border-slate-900 text-slate-900 px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-slate-900 hover:text-white transition-all duration-500">
              Request Full Portfolio
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AllProjects;