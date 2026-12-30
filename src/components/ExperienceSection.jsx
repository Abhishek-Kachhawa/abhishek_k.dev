import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Sparkles, ExternalLink } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection({ darkMode }) {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <Briefcase size={14} /> Career Journey
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Work <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Experience</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Proven track record of designing, developing, and deploying high-impact mobile and web applications in IT services companies.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Line */}
          <div className={`absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 ${
            darkMode ? 'bg-[#1C2B57]' : 'bg-[#0c142b]/20'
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
                      ? darkMode ? 'bg-[#1D357A] border-[#070B18] text-white shadow-lg shadow-black/50' : 'bg-[#0c142b] border-slate-50 text-white shadow-lg shadow-[#0c142b]/30'
                      : darkMode
                        ? 'bg-[#0c142b] border-[#263E80] text-[#88A6FF]'
                        : 'bg-white border-[#0c142b]/30 text-[#0c142b] shadow-sm'
                  }`}>
                    <Sparkles size={14} />
                  </div>

                  {/* Card Content */}
                  <div className={`ml-12 md:ml-0 w-full md:w-[calc(50%-2.5rem)] ${
                    isEven ? 'md:mr-auto text-left' : 'md:ml-auto text-left'
                  }`}>
                    
                    <div className={`p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
                      darkMode
                        ? 'bg-[#0c142b] border-[#1C2B57] shadow-xl shadow-black/25 hover:border-[#4F75E8]/60 hover:shadow-2xl hover:shadow-black/30'
                        : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
                    }`}>
                      
                      {/* Period Badge & Current Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                          darkMode ? 'bg-[#080D1D] text-[#B3C7FF] border-[#1C2B57]' : 'bg-[#0c142b]/[0.06] text-[#0c142b] border-[#0c142b]/20'
                        }`}>
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider border ${
                            darkMode
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            Present Role
                          </span>
                        )}
                      </div>

                      {/* Role & Company with Logo */}
                      <div className="flex items-start gap-3.5 mb-4">
                        {exp.companyLogo && (
                          <div className={`h-12 w-14 sm:w-16 rounded-xl border p-1.5 flex items-center justify-center shrink-0 shadow-xs ${
                            exp.logoDarkBg
                              ? 'bg-[#0c142b] border-[#263E80]'
                              : 'bg-white border-slate-200'
                          }`}>
                            <img
                              src={exp.companyLogo}
                              alt={`${exp.company} logo`}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {exp.role}
                          </h3>
                          <div className={`flex flex-wrap items-center gap-2 text-sm font-semibold ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                            {exp.companyUrl ? (
                              <a
                                href={exp.companyUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 hover:underline"
                              >
                                <span>{exp.company}</span>
                                <ExternalLink size={13} className="shrink-0" />
                              </a>
                            ) : (
                              <span>{exp.company}</span>
                            )}
                            <span className="text-slate-400">•</span>
                            <span className={`text-xs font-medium flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                              <MapPin size={12} /> {exp.location}
                            </span>
                          </div>
                        </div>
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
                            <CheckCircle size={15} className={darkMode ? "text-[#88A6FF] shrink-0 mt-0.5" : "text-[#0c142b] shrink-0 mt-0.5"} />
                            <span className={`text-xs sm:text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Projects Highlight Pills */}
                      {exp.projectsHighlighted && exp.projectsHighlighted.length > 0 && (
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
                                    ? 'bg-[#080D1D] border-[#1C2B57] text-slate-300'
                                    : 'bg-[#0c142b]/[0.05] border-[#0c142b]/15 text-slate-800'
                                }`}
                              >
                                {proj}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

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
