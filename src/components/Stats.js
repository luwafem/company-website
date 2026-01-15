// components/Stats.js
import React from 'react';

const Stats = ({ stats }) => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-md">
            <h2 className="text-3xl font-light tracking-tight mb-4">
              Proven <span className="italic font-medium text-slate-400">Performance</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed tracking-wide">
              Measurable excellence across our Nigerian portfolio, 
              defined by precision and client satisfaction.
            </p>
          </div>
          {/* Decorative minimalist line */}
          <div className="hidden md:block h-[1px] flex-grow mx-12 bg-slate-800 mb-4"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-800">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="p-10 border-r border-b border-slate-800 hover:bg-slate-800/30 transition-colors duration-500"
            >
              <span className="text-[10px] font-mono text-slate-500 mb-6 block tracking-[0.2em]">
                METRIC_0{index + 1}
              </span>
              <div className="text-5xl md:text-6xl font-light tracking-tighter mb-4 text-white">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;