import React from 'react';
import { Award, GraduationCap, ShieldCheck, CheckCircle2, BookOpen, Star, ExternalLink } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';

export default function CertificationsSection({ darkMode }) {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <Award size={14} /> Credentials & Education
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Certifications & <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Academic Background</span>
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
            <ShieldCheck className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"} size={22} />
            Professional Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border text-left flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-xl hover:shadow-black/30 shadow-xl shadow-black/25'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold mb-4 shadow-md ${
                    darkMode ? 'bg-[#1D357A] border border-[#4F75E8]/40 shadow-black/40' : 'bg-[#0c142b] shadow-[#0c142b]/25'
                  }`}>
                    <Award size={24} />
                  </div>

                  <span className={`text-[11px] font-bold tracking-wider uppercase block mb-1 ${
                    darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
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
                  darkMode ? 'border-[#1C2B57]' : 'border-slate-100'
                }`}>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                    darkMode ? 'bg-[#080D1D] text-[#B3C7FF] border-[#1C2B57]' : 'bg-[#0c142b]/[0.06] text-[#0c142b] border-[#0c142b]/20'
                  }`}>
                    {cert.badge}
                  </span>
                  <span className={`text-xs font-mono ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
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
            <GraduationCap className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"} size={24} />
            Academic Qualification
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
                  darkMode
                    ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-xl hover:shadow-black/30 shadow-xl shadow-black/25'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl border ${
                    darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'
                  }`}>
                    <GraduationCap size={22} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                    darkMode ? 'bg-[#080D1D] text-[#B3C7FF] border-[#1C2B57]' : 'bg-[#0c142b]/[0.06] text-[#0c142b] border-[#0c142b]/20'
                  }`}>
                    {edu.score}
                  </span>
                </div>

                <h4 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {edu.degree}
                </h4>
                
                <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                  {edu.field}
                </p>

                {edu.institutionUrl ? (
                  <a
                    href={edu.institutionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm mb-1 font-medium hover:underline transition-colors ${
                      darkMode ? 'text-slate-300 hover:text-[#88A6FF]' : 'text-slate-700 hover:text-[#0c142b]'
                    }`}
                  >
                    <span>{edu.institution}</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </a>
                ) : (
                  <p className={`text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {edu.institution}
                  </p>
                )}
                
                <div className={`flex items-center justify-between text-xs mt-4 pt-3 border-t ${
                  darkMode ? 'border-[#1C2B57] text-slate-400' : 'border-slate-100 text-slate-500'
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
