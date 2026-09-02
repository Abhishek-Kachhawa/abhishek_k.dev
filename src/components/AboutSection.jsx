import React from 'react';
import { User, Smartphone, Server, Zap, CheckCircle2, Award, MapPin, GraduationCap, Building2, Download, Sparkles } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

export default function AboutSection({ darkMode }) {
  const highlights = [
    {
      icon: <Smartphone className={darkMode ? "text-blue-400" : "text-slate-900"} size={24} />,
      title: "Cross-Platform Mobile Apps",
      description: "Expert in building Flutter iOS & Android apps with clean state management (Provider, GetX, BLoC, Riverpod)."
    },
    {
      icon: <Server className={darkMode ? "text-blue-400" : "text-slate-900"} size={24} />,
      title: "Full-Stack & Backend APIs",
      description: "Proficient in React.js, Node.js, Express.js, and Adonis.js for building scalable REST APIs & Web applications."
    },
    {
      icon: <Zap className={darkMode ? "text-blue-400" : "text-slate-900"} size={24} />,
      title: "Real-Time & Third Party Integrations",
      description: "Hands-on experience with Socket.IO chat, FCM Push Notifications, Google Maps SDK, Hive, and Razorpay payment gateways."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <User size={14} /> About Me
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Engineering High-Performance <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Mobile & Web Apps</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            A dedicated developer passionate about creating seamless cross-platform experiences, optimizing app performance, and delivering real business value.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio & Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className={`p-8 rounded-3xl border transition-all ${
              darkMode 
                ? 'bg-[#111827]/90 border-slate-800/90 shadow-2xl backdrop-blur-xl' 
                : 'bg-white border-slate-200 shadow-md'
            }`}>
              {/* Profile Card Header */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-6 border-b border-slate-800/60">
                <div className="relative shrink-0 group">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-0.5 bg-slate-900 border-2 border-blue-500/40 shadow-xl overflow-hidden">
                    <img
                      src={personalDetails.profileImage}
                      alt={personalDetails.name}
                      className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-slate-900 rounded-full shadow" title="Open to opportunities" />
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                    darkMode ? 'bg-[#0B0F19] text-blue-400 border border-blue-900/40' : 'bg-slate-100 text-slate-900 border border-slate-300'
                  }`}>
                    <Sparkles size={12} /> Senior Mobile Developer
                  </div>
                  <h3 className={`text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {personalDetails.name}
                  </h3>
                  <p className={`text-sm font-medium mt-1 ${darkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                    {personalDetails.role}
                  </p>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    📍 {personalDetails.location}
                  </p>
                </div>
              </div>

              <p className={`leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {personalDetails.summary}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mb-8 border-t border-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#0B0F19] border-slate-800 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Location</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Indore / Ujjain (M.P), India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#0B0F19] border-slate-800 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Education</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      B.Tech CSE (2025 Graduate)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#0B0F19] border-slate-800 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
                    <Building2 size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Current Role</span>
                    <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Sr. Flutter Developer @ Acore IT Hub
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${darkMode ? 'bg-[#0B0F19] border-slate-800 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-800'}`}>
                    <Award size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Certification</span>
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
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white shadow-xl transition-all hover:-translate-y-0.5 ${
                    darkMode ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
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
                    ? 'bg-[#111827]/80 border-slate-800/80 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5'
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl border shrink-0 ${
                    darkMode ? 'bg-[#0B0F19] border-blue-900/40 text-blue-400' : 'bg-slate-100 border-slate-200'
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
