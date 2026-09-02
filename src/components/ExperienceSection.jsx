import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection({ darkMode }) {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <Briefcase size={14} /> Career Journey
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Work <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Experience</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Proven track record of designing, developing, and deploying high-impact mobile and web applications in IT services companies.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Line */}
          <div className={`absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 ${
            darkMode ? 'bg-slate-800' : 'bg-slate-300'
          }`} />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-start group">
                  
                  {/* Timeline Dot */}
                  <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border-4 flex items-center justify-center z-10 transition-transform group-hover:scale-125 ${
                    exp.current
                      ? darkMode ? 'bg-blue-600 border-[#0A0E17] text-white shadow-lg shadow-blue-600/50' : 'bg-slate-900 border-white text-white shadow-lg'
                      : darkMode
                        ? 'bg-[#111827] border-slate-700 text-blue-400'
                        : 'bg-white border-slate-400 text-slate-800 shadow-sm'
                  }`}>
                    <Sparkles size={14} />
                  </div>

                  {/* Card Content */}
                  <div className={`ml-12 md:ml-0 w-full md:w-[calc(50%-2.5rem)] ${
                    isEven ? 'md:mr-auto text-left' : 'md:ml-auto text-left'
                  }`}>
                    
                    <div className={`p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
                      darkMode
                        ? 'bg-[#111827]/90 border-slate-800/90 shadow-xl hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5'
                        : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
                    }`}>
                      
                      {/* Period Badge & Current Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                          darkMode ? 'bg-[#0B0F19] text-blue-400 border border-blue-900/40' : 'bg-slate-100 text-slate-900 border-slate-300'
                        }`}>
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-500/30">
                            Present Role
                          </span>
                        )}
                      </div>

                      {/* Role & Company */}
                      <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {exp.role}
                      </h3>
                      <div className={`flex items-center gap-2 text-sm font-semibold mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                        <span>{exp.company}</span>
                        <span className="text-slate-400">•</span>
                        <span className={`text-xs font-medium flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          <MapPin size={12} /> {exp.location}
                        </span>
                      </div>

                      <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {exp.description}
                      </p>

                      {/* Key Achievements */}
                      <div className="space-y-2 mb-6">
                        <span className={`text-xs font-bold uppercase tracking-wider block mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Key Contributions
                        </span>
                        {exp.keyAchievements.map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5">
                            <CheckCircle size={15} className={darkMode ? "text-blue-400 shrink-0 mt-0.5" : "text-slate-900 shrink-0 mt-0.5"} />
                            <span className={`text-xs sm:text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Projects Highlight Pills */}
                      <div>
                        <span className={`text-xs font-bold uppercase tracking-wider block mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Delivered Apps & Systems
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.projectsHighlighted.map((proj, i) => (
                            <span
                              key={i}
                              className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                                darkMode
                                  ? 'bg-[#0B0F19] border-slate-800 text-slate-300'
                                  : 'bg-slate-100 border-slate-200 text-slate-800'
                              }`}
                            >
                              {proj}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
