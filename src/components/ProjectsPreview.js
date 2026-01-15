// components/ProjectsPreview.js
import React from 'react';
import { Link } from 'react-router-dom';

const ProjectsPreview = ({ projects }) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Minimalist Header */}
        <div className="mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 block mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900">
            Selected <span className="italic font-medium">Work</span>
          </h2>
        </div>
        
        {/* Project List: Clean Architectural Layout */}
        <div className="space-y-32">
          {projects.slice(0, 3).map((project, index) => (
            <div key={project.id} className="group flex flex-col lg:flex-row gap-12 items-center">
              {/* Image Container with subtle zoom */}
              <div className="w-full lg:w-3/5 overflow-hidden bg-slate-100">
                <Link to={`/projects/${project.id}`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-[400px] md:h-[500px] object-cover grayscale-[50%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                </Link>
              </div>
              
              {/* Text Content */}
              <div className="w-full lg:w-2/5">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-mono text-slate-400">0{index + 1}</span>
                  <div className="h-[1px] w-8 bg-slate-200"></div>
                  <span className="text-xs uppercase tracking-widest text-slate-500">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-light text-slate-900 mb-6 group-hover:italic transition-all duration-300">
                  {project.title}
                </h3>
                
                <p className="text-slate-500 leading-relaxed mb-8 font-light">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <span className="text-xs text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                    {project.location}
                  </span>
                  <Link 
                    to={`/projects/${project.id}`}
                    className="text-xs font-bold tracking-[0.2em] uppercase hover:translate-x-2 transition-transform duration-300"
                  >
                    View Project +
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Minimalist "View All" Link */}
        <div className="mt-32 text-center">
          <Link 
            to="/projects"
            className="inline-block px-12 py-5 border border-slate-200 text-xs font-bold uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white transition-all duration-500"
          >
            Explore All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;