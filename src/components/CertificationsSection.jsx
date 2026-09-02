import React from 'react';
import { Award, GraduationCap, ShieldCheck, CheckCircle2, BookOpen, Star } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';

export default function CertificationsSection({ darkMode }) {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <Award size={14} /> Credentials & Education
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Certifications & <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Academic Background</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Verified certifications from Oracle Cloud Infrastructure, VOLCANUS Academy, Mindcluster, and National Cadet Corps.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mb-20">
          <h3 className={`text-xl font-bold mb-8 text-left flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            <ShieldCheck className={darkMode ? "text-blue-400" : "text-slate-900"} size={22} />
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border text-left flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'bg-[#111827]/90 border-slate-800/90 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 shadow-xl'
                    : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold mb-4 shadow-md ${
                    darkMode ? 'bg-blue-600 shadow-blue-600/30' : 'bg-slate-900'
                  }`}>
                    <Award size={24} />
                  </div>

                  <span className={`text-[11px] font-bold tracking-wider uppercase block mb-1 ${
                    darkMode ? 'text-blue-400' : 'text-blue-900'
                  }`}>
                    {cert.issuer}
                  </span>
                  
                  <h4 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {cert.title}
                  </h4>

                  <p className={`text-xs mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {cert.type}
                  </p>
                </div>

                <div className={`pt-4 border-t flex items-center justify-between ${
                  darkMode ? 'border-slate-800' : 'border-slate-100'
                }`}>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                    darkMode ? 'bg-[#0B0F19] text-blue-400 border border-blue-900/40' : 'bg-slate-100 text-slate-900 border-slate-300'
                  }`}>
                    {cert.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {cert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline Cards */}
        <div>
          <h3 className={`text-xl font-bold mb-8 text-left flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            <GraduationCap className={darkMode ? "text-blue-400" : "text-slate-900"} size={24} />
            Academic Qualification
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
                  darkMode
                    ? 'bg-[#111827]/90 border-slate-800/90 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 shadow-xl'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-[#0B0F19] border-blue-900/40 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-900'
                  }`}>
                    <GraduationCap size={22} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                    darkMode ? 'bg-[#0B0F19] text-blue-400 border border-blue-900/40' : 'bg-slate-100 text-slate-900 border-slate-300'
                  }`}>
                    {edu.score}
                  </span>
                </div>

                <h4 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {edu.degree}
                </h4>
                
                <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                  {edu.field}
                </p>

                <p className={`text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {edu.institution}
                </p>
                
                <div className={`flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t ${
                  darkMode ? 'border-slate-800' : 'border-slate-100'
                }`}>
                  <span>{edu.location}</span>
                  <span className="font-mono">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
