import React from 'react';
import { User, Smartphone, Server, Zap, CheckCircle2, Award, MapPin, GraduationCap, Building2, Download, Sparkles } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

export default function AboutSection({ darkMode }) {
  const highlights = [
    {
      icon: <Smartphone className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"} size={24} />,
      title: "Multi-Platform App Engineering",
      description: "Building production Flutter apps across Android, iOS, Web, Windows & Desktop alongside native Android (Kotlin) development."
    },
    {
      icon: <Server className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"} size={24} />,
      title: "Full-Stack, Backend & Databases",
      description: "Scalable APIs and web platforms with Node.js, Express.js, Adonis.js, Java, and React.js backed by PostgreSQL, MySQL, and MongoDB."
    },
    {
      icon: <Zap className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"} size={24} />,
      title: "Gen AI, MCP & Cloud DevOps",
      description: "Integrating Generative AI, AI agents, and Model Context Protocol (MCP) workflows, containerized with Docker, Kubernetes, and GitHub."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <User size={14} /> About Me
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Engineering Scalable <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Software, AI & Multi-Platform Systems</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            A Software Engineer passionate about building reliable full-stack backends, cross-platform mobile & desktop apps, and Gen AI workflows.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio & Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className={`p-8 rounded-3xl border transition-all ${
              darkMode 
                ? 'bg-[#0c142b] border-[#1C2B57] shadow-2xl shadow-black/30 backdrop-blur-xl' 
                : 'bg-white border-slate-200 shadow-sm'
            }`}>
              {/* Profile Card Header */}
              <div className={`flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-6 border-b ${
                darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
              }`}>
                <div className="relative shrink-0 group">
                  <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-0.5 border-2 shadow-xl overflow-hidden ${
                    darkMode ? 'bg-[#0c142b] border-[#4F75E8]/50' : 'bg-white border-[#0c142b]/25'
                  }`}>
                    <img
                      src={personalDetails.profileImage}
                      alt={personalDetails.name}
                      className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className={`absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 rounded-full shadow ${
                    darkMode ? 'border-[#0c142b]' : 'border-white'
                  }`} title="Open to opportunities" />
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border mb-2 ${
                    darkMode ? 'bg-[#15244F] text-[#B3C7FF] border-[#263E80]' : 'bg-[#0c142b]/[0.06] text-[#0c142b] border-[#0c142b]/20'
                  }`}>
                    <Sparkles size={12} /> Software Engineer
                  </div>
                  <h3 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {personalDetails.name}
                  </h3>
                  <p className={`text-sm font-medium mt-1 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                    {personalDetails.role}
                  </p>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    📍 {personalDetails.location}
                  </p>
                </div>
              </div>

              <p className={`leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {personalDetails.summary}
              </p>
              
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mb-8 border-t ${
                darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className={`text-xs block font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Location</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Indore / Ujjain (M.P), India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <span className={`text-xs block font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Education</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      B.Tech CSE (2025 Graduate)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <Building2 size={18} />
                  </div>
                  <div>
                    <span className={`text-xs block font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Current Role</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Software Engineer @ Immortal Technovation
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <Award size={18} />
                  </div>
                  <div>
                    <span className={`text-xs block font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Certification</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Oracle OCI Certified (2025)
                    </span>
                  </div>
                </div>
              </div>

              {/* Resume Download CTA Bar */}
              <div className="pt-2">
                <a
                  href={encodeURI(personalDetails.resumeUrl)}
                  download="Abhishek_Kachhawa_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/40'
                      : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/25'
                  }`}
                >
                  <Download size={18} />
                  Download Full Resume (PDF)
                </a>
              </div>

            </div>
          </div>

          {/* Highlights Column */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 hover:scale-[1.02] ${
                  darkMode
                    ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-lg hover:shadow-black/30'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl border shrink-0 ${
                    darkMode ? 'bg-[#080D1D] border-[#1C2B57]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15'
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {item.title}
                    </h4>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
