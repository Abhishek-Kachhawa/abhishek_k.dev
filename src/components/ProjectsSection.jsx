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
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <Layers size={14} /> Portfolio Showcase
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Featured <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Apps & Projects</span>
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
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? darkMode
                      ? 'bg-[#1D357A] text-white border border-[#4F75E8]/40 shadow-lg shadow-black/40 scale-[1.02]'
                      : 'bg-[#0c142b] text-white shadow-lg shadow-[#0c142b]/25 scale-[1.02]'
                    : darkMode
                      ? 'bg-[#0c142b] border border-[#1C2B57] text-slate-300 hover:text-white hover:bg-[#15244F]'
                      : 'bg-white border border-slate-200 text-slate-700 hover:text-[#0c142b] hover:border-[#0c142b]/40 shadow-xs'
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
                  ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-2xl hover:shadow-black/30 shadow-xl shadow-black/25'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-lg hover:border-[#0c142b]/35'
              }`}
            >
              <div>
                
                {/* Card Header Banner */}
                <div className={`min-h-[152px] relative p-6 flex flex-col justify-between gap-4 overflow-hidden border-b ${
                  darkMode
                    ? 'bg-gradient-to-br from-[#131F42] via-[#0c142b] to-[#080D1D] border-[#1C2B57]'
                    : 'bg-gradient-to-br from-[#0c142b]/[0.07] via-[#0c142b]/[0.03] to-slate-100 border-[#0c142b]/15'
                }`}>
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      darkMode
                        ? 'bg-[#080D1D]/90 text-slate-200 border-[#263E80]'
                        : 'bg-white/95 text-[#0c142b] border-[#0c142b]/20 shadow-xs'
                    }`}>
                      {project.type}
                    </span>
                    {project.featured && (
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border flex items-center gap-1 shrink-0 ${
                        darkMode
                          ? 'bg-[#1D357A] text-[#B3C7FF] border-[#4F75E8]/50'
                          : 'bg-[#0c142b] text-white border-[#0c142b] shadow-xs'
                      }`}>
                        <Sparkles size={12} /> Featured
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center gap-3.5">
                    {project.logo && (
                      <div className={`w-13 h-13 rounded-2xl border flex items-center justify-center shrink-0 shadow-sm overflow-hidden ${
                        project.logoCover
                          ? 'p-0 border-slate-200/80 dark:border-[#263E80]'
                          : project.logoDarkBg
                            ? 'p-1.5 bg-[#0c142b] border-[#263E80]'
                            : 'p-1.5 bg-white border-slate-200'
                      }`}>
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          className={project.logoCover ? 'w-full h-full object-cover' : 'max-h-full max-w-full object-contain'}
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className={`font-bold text-lg sm:text-xl leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {project.title}
                      </h3>
                      <p className={`text-xs font-semibold mt-0.5 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                        {project.company}
                      </p>
                    </div>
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
                        <CheckCircle2 size={14} className={darkMode ? "text-[#88A6FF] shrink-0 mt-0.5" : "text-[#0c142b] shrink-0 mt-0.5"} />
                        <span className={`line-clamp-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {hl}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Tech Tags & Details CTA */}
              <div className={`px-6 pb-6 pt-3 border-t flex items-center justify-between ${
                darkMode ? 'border-[#1C2B57]' : 'border-slate-100'
              }`}>
                <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium border ${
                        darkMode
                          ? 'bg-[#080D1D] border-[#1C2B57] text-slate-300'
                          : 'bg-[#0c142b]/[0.05] border-[#0c142b]/15 text-slate-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className={`text-[10px] font-bold self-center ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                        darkMode
                          ? 'bg-[#080D1D] border-[#263E80] text-[#B3C7FF] hover:bg-[#1D357A] hover:text-white'
                          : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b] hover:bg-[#0c142b]/[0.12]'
                      }`}
                      title="Open Live Project"
                    >
                      Live <ExternalLink size={12} />
                    </a>
                  )}
                  <div className={`font-bold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform ${
                    darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
                  }`}>
                    Details <ArrowRight size={14} />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Detailed Modal Popup */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04060E]/80 backdrop-blur-md animate-fadeIn">
            <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl text-left ${
              darkMode ? 'bg-[#0c142b] border-[#263E80] text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              
              {/* Header Theme Banner */}
              <div className={`p-8 relative border-b ${
                darkMode
                  ? 'bg-gradient-to-br from-[#131F42] via-[#0c142b] to-[#080D1D] border-[#1C2B57]'
                  : 'bg-gradient-to-br from-[#0c142b]/[0.07] via-[#0c142b]/[0.03] to-slate-100 border-[#0c142b]/15'
              }`}>
                <button
                  onClick={() => setSelectedProject(null)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-colors border cursor-pointer ${
                    darkMode
                      ? 'bg-[#080D1D] text-slate-200 hover:bg-[#15244F] border-[#263E80]'
                      : 'bg-white text-[#0c142b] hover:bg-[#0c142b]/[0.06] border-[#0c142b]/20 shadow-xs'
                  }`}
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-4 pr-10">
                  {selectedProject.logo && (
                    <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-2xl border flex items-center justify-center shrink-0 shadow-md overflow-hidden ${
                      selectedProject.logoCover
                        ? 'p-0 border-slate-200/80 dark:border-[#263E80]'
                        : selectedProject.logoDarkBg
                          ? 'p-2 bg-[#0c142b] border-[#263E80]'
                          : 'p-2 bg-white border-slate-200'
                    }`}>
                      <img
                        src={selectedProject.logo}
                        alt={`${selectedProject.title} logo`}
                        className={selectedProject.logoCover ? 'w-full h-full object-cover' : 'max-h-full max-w-full object-contain'}
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border mb-2 inline-block ${
                      darkMode
                        ? 'bg-[#080D1D] text-[#B3C7FF] border-[#263E80]'
                        : 'bg-white text-[#0c142b] border-[#0c142b]/20'
                    }`}>
                      {selectedProject.type}
                    </span>
                    <h3 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {selectedProject.title}
                    </h3>
                    <p className={`text-sm font-semibold mt-1 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                      {selectedProject.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-6">
                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                    darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
                  }`}>
                    Project Overview
                  </h4>
                  <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                    darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
                  }`}>
                    Key Features & Technical Implementations
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProject.highlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className={darkMode ? "text-[#88A6FF] shrink-0 mt-0.5" : "text-[#0c142b] shrink-0 mt-0.5"} />
                        <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {hl}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                    darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
                  }`}>
                    Technologies & Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                          darkMode
                            ? 'bg-[#080D1D] border-[#1C2B57] text-slate-200'
                            : 'bg-[#0c142b]/[0.05] border-[#0c142b]/15 text-slate-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                  darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
                }`}>
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {selectedProject.links || selectedProject.liveUrl ? 'Live Production Links' : 'Live on Play Store / Production Environment'}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.links ? (
                      selectedProject.links.map((linkItem, idx) => (
                        <a
                          key={idx}
                          href={linkItem.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-semibold text-xs sm:text-sm border transition-all ${
                            darkMode
                              ? 'bg-[#080D1D] border-[#263E80] text-[#B3C7FF] hover:bg-[#1D357A] hover:text-white'
                              : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b] hover:bg-[#0c142b]/[0.12]'
                          }`}
                        >
                          {linkItem.label} <ExternalLink size={14} />
                        </a>
                      ))
                    ) : selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                          darkMode
                            ? 'bg-[#080D1D] border-[#263E80] text-[#B3C7FF] hover:bg-[#1D357A] hover:text-white'
                            : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b] hover:bg-[#0c142b]/[0.12]'
                        }`}
                      >
                        Visit Live Site <ExternalLink size={15} />
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className={`px-5 py-2.5 rounded-xl text-white font-semibold text-sm shadow-lg transition-all cursor-pointer ${
                        darkMode
                          ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/40'
                          : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/25'
                      }`}
                    >
                      Close Preview
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
