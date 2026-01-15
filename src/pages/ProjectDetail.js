// pages/ProjectDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData, servicesData } from '../data/data';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-light text-slate-900 mb-6">Project Not Found</h1>
          <Link to="/projects" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-slate-900 pb-1">
            Return to Archive
          </Link>
        </div>
      </div>
    );
  }

  // Find related services based on project category
  const relatedServices = servicesData.filter(service => 
    project.category.toLowerCase().includes(service.title.toLowerCase()) ||
    (project.services && project.services.some(s => s.includes(service.title)))
  );

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Navigation & Project Meta */}
        <div className="flex justify-between items-center mb-12">
          <Link to="/projects" className="text-[10px] uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors group flex items-center gap-2">
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Project Archive
          </Link>
          <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-mono">
            REF_NO: FS-{String(project.id).padStart(3, '0')}
          </span>
        </div>

        {/* Project Header */}
        <div className="mb-20">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
            <div className="lg:w-2/3">
              <div className="mb-6 flex gap-4">
                <span className="text-[10px] uppercase tracking-[0.3em] bg-slate-900 text-white px-3 py-1">
                  {project.category}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 self-center">
                  {project.location}
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl font-light tracking-tighter text-slate-900 leading-[0.9] mb-8">
                {project.title}
              </h1>
              <p className="text-xl text-slate-500 font-light max-w-3xl leading-relaxed">
                {project.description}
              </p>
            </div>
            
            {/* Technical Specs Sidebar */}
            <div className="lg:w-1/3 w-full border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-12">
              <div className="grid grid-cols-2 gap-y-10">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-slate-300 mb-2 font-mono">Client</div>
                  <div className="text-xs uppercase font-bold tracking-widest text-slate-900">{project.details.client}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-slate-300 mb-2 font-mono">Timeline</div>
                  <div className="text-xs uppercase font-bold tracking-widest text-slate-900">{project.details.duration}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-slate-300 mb-2 font-mono">Status</div>
                  <div className="text-xs uppercase font-bold tracking-widest text-green-600">Delivered</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-slate-300 mb-2 font-mono">Year</div>
                  <div className="text-xs uppercase font-bold tracking-widest text-slate-900">{project.completionDate}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Hero Visual */}
        <div className="mb-24">
          <div className="aspect-[21/9] overflow-hidden bg-slate-100">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="mt-4 text-right">
            <span className="text-[10px] uppercase tracking-[0.4em] text-slate-300 font-mono italic">Primary_Capture_Site.raw</span>
          </div>
        </div>

        {/* Deep Dive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
          {/* Left Column: Outcome */}
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-slate-900 text-white p-12">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-slate-500 mb-8 font-bold">The Result</h3>
              <p className="text-2xl font-light leading-relaxed italic border-l-2 border-slate-700 pl-6">
                "{project.details.outcome}"
              </p>
            </div>
          </div>

          {/* Right Column: Analysis */}
          <div className="lg:col-span-8 space-y-24">
            <section>
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-slate-300 mb-6 font-bold underline decoration-slate-100 underline-offset-8">01. Critical Challenge</h4>
              <p className="text-3xl font-light text-slate-900 leading-tight">
                {project.details.challenges}
              </p>
            </section>

            <section>
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-slate-300 mb-6 font-bold underline decoration-slate-100 underline-offset-8">02. Strategic Solution</h4>
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                {project.details.solution}
              </p>
            </section>
          </div>
        </div>

        {/* RESTORED GALLERY SECTION */}
        <div className="mb-32">
          <div className="flex justify-between items-baseline mb-12 border-b border-slate-100 pb-4">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900">
              Site Documentation & Assets
            </h3>
            <span className="text-[10px] font-mono text-slate-300 uppercase">
              Visual_Log_{String(project.id).padStart(2, '0')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Maps over an array of images if they exist in your data, otherwise uses placeholders */}
            {(project.gallery || [1, 2, 3, 4]).map((img, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden bg-slate-50 border border-slate-100">
                {typeof img === 'string' ? (
                  <img 
                    src={img} 
                    alt={`Documentation ${index + 1}`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                     <span className="text-[9px] font-mono text-slate-300 uppercase tracking-widest mb-2">Technical_Asset_0{index + 1}</span>
                     <div className="w-8 h-[1px] bg-slate-200 group-hover:w-12 transition-all"></div>
                  </div>
                )}
                <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Applied Services */}
        {relatedServices.length > 0 && (
          <div className="mb-32 border-t border-slate-100 pt-20">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-12">Related Competencies</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map(service => (
                <Link key={service.id} to={`/services/${service.id}`} className="group p-8 border border-slate-50 hover:border-slate-900 transition-all">
                  <span className="text-3xl block mb-4 group-hover:-translate-y-1 transition-transform">{service.icon}</span>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-2">{service.title}</h4>
                  <p className="text-[11px] text-slate-400 uppercase tracking-tighter">View Specialist Details</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="border border-slate-900 p-12 md:p-24 text-center">
          <h2 className="text-4xl font-light mb-10 text-slate-900">Request a technical <span className="italic">facility audit</span>.</h2>
          <Link to="/contact">
            <button className="bg-slate-900 text-white px-12 py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-slate-800 transition-all">
              Consult with our experts
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetail;