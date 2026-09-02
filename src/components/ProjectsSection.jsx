import React, { useState } from 'react';
import { Layers, ExternalLink, Smartphone, Sparkles, Filter, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projects } from '../data/portfolioData';

export default function ProjectsSection({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterCategories = ['All', 'Mobile Apps', 'Full Stack & Web', 'Systems & Backend'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <Layers size={14} /> Portfolio Showcase
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Featured <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Apps & Projects</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore 15+ live mobile super apps, property portals, business networking platforms, and backend cloud IDE engines.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {filterCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? darkMode
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                      : 'bg-slate-900 text-white shadow-md scale-105'
                    : darkMode
                      ? 'bg-[#111827] border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 text-left flex flex-col justify-between ${
                darkMode
                  ? 'bg-[#111827]/90 border-slate-800/90 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 shadow-xl'
                  : 'bg-white border-slate-200 shadow-md hover:shadow-xl hover:border-slate-300'
              }`}
            >
              <div>
                
                {/* Executive Navy Header Banner */}
                <div className={`h-36 relative p-6 flex flex-col justify-between overflow-hidden shadow-inner ${
                  darkMode ? 'bg-[#0B0F19] border-b border-slate-800' : 'bg-slate-900 border-b border-slate-800'
                }`}>
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900/90 text-slate-200 border border-slate-700">
                      {project.type}
                    </span>
                    {project.featured && (
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border flex items-center gap-1 shadow-md ${
                        darkMode ? 'bg-blue-950/90 text-blue-400 border-blue-800/60' : 'bg-white/10 text-white border-white/20'
                      }`}>
                        <Sparkles size={12} /> Featured App
                      </span>
                    )}
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-white font-bold text-xl drop-shadow-md">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs font-medium opacity-90">
                      {project.company}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className={`text-sm leading-relaxed mb-6 line-clamp-3 ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Highlights Bullet */}
                  <div className="space-y-1.5 mb-6">
                    {project.highlights.slice(0, 2).map((hl, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 size={14} className={darkMode ? "text-blue-400 shrink-0 mt-0.5" : "text-slate-900 shrink-0 mt-0.5"} />
                        <span className={`line-clamp-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {hl}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Tech Tags & Details CTA */}
              <div className={`px-6 pb-6 pt-2 border-t flex items-center justify-between ${
                darkMode ? 'border-slate-800' : 'border-slate-100'
              }`}>
                <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium border ${
                        darkMode
                          ? 'bg-[#0B0F19] border-slate-800 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className={`text-[10px] font-bold self-center ${darkMode ? 'text-blue-400' : 'text-slate-900'}`}>
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className={`font-semibold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform ${
                  darkMode ? 'text-blue-400 font-bold' : 'text-slate-900'
                }`}>
                  Details <ArrowRight size={14} />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Detailed Modal Popup */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl text-left ${
              darkMode ? 'bg-[#0D1322] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              
              {/* Header Theme Banner */}
              <div className="p-8 bg-[#0B0F19] relative border-b border-slate-800">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors border border-slate-700"
                >
                  <X size={20} />
                </button>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-900 text-slate-300 border border-slate-700 mb-2 inline-block">
                  {selectedProject.type}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-slate-300 text-sm font-medium mt-1">
                  {selectedProject.company}
                </p>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-6">
                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                    darkMode ? 'text-blue-400' : 'text-slate-900'
                  }`}>
                    Project Overview
                  </h4>
                  <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                    darkMode ? 'text-blue-400' : 'text-slate-900'
                  }`}>
                    Key Features & Technical Implementations
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProject.highlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className={darkMode ? "text-blue-400 shrink-0 mt-0.5" : "text-slate-900 shrink-0 mt-0.5"} />
                        <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {hl}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                    darkMode ? 'text-blue-400' : 'text-slate-900'
                  }`}>
                    Technologies & Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                          darkMode
                            ? 'bg-[#0B0F19] border-slate-800 text-slate-200'
                            : 'bg-slate-100 border-slate-200 text-slate-900'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-xs text-slate-400">
                    Live on Play Store / Production Environment
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`px-5 py-2.5 rounded-xl text-white font-semibold text-sm shadow-md transition-all ${
                      darkMode ? 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30' : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    Close Preview
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
