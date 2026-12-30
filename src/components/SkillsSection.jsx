import React, { useState } from 'react';
import { Cpu, Smartphone, Code, Database, Terminal, Sparkles } from 'lucide-react';
import TechIcon, { techIconMap } from './TechLogos';
import { skillCategories } from '../data/portfolioData';

export default function SkillsSection({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState(0);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone size={20} />;
      case 'Cpu': return <Cpu size={20} />;
      case 'Code': return <Code size={20} />;
      case 'Database': return <Database size={20} />;
      case 'Terminal': return <Terminal size={20} />;
      case 'Sparkles': return <Sparkles size={20} />;
      default: return <Code size={20} />;
    }
  };

  const ecosystemTechs = [
    "Flutter (Android, iOS, Web, Windows & Desktop)", "Android (Kotlin)", "Dart", "Java", "Swift (iOS)",
    "React.js", "Node.js & Express.js", "Adonis.js", "PostgreSQL", "MySQL", "MongoDB",
    "Generative AI (Gen AI)", "MCP (Model Context Protocol)", "AI & LLM Integrations",
    "Docker", "Kubernetes", "Git & GitHub", "Tailwind CSS", "JavaScript / TypeScript",
    "Provider", "GetX", "BLoC", "Riverpod",
    "Firebase (Auth, FCM, Firestore)", "Socket.IO & Realtime Chat", "Hive & SQLite Local DB",
    "Google Maps Integration", "Razorpay Payment Gateway", "REST APIs Integration", "Postman"
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <Cpu size={14} /> Skills & Expertise
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Technical <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Capabilities & Tech Stack</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Comprehensive skillset spanning cross-platform mobile engineering, backend APIs, state management, and cloud integrations.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat, idx) => {
            const isActive = activeCategory === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? darkMode
                      ? 'bg-[#1D357A] text-white border border-[#4F75E8]/40 shadow-lg shadow-black/40 scale-[1.02]'
                      : 'bg-[#0c142b] text-white shadow-lg shadow-[#0c142b]/25 scale-[1.02]'
                    : darkMode
                      ? 'bg-[#0c142b] border border-[#1C2B57] text-slate-300 hover:text-white hover:bg-[#15244F]'
                      : 'bg-white border border-slate-200 text-slate-700 hover:text-[#0c142b] hover:border-[#0c142b]/40 shadow-xs'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skill Cards with Brand Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {skillCategories[activeCategory].skills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex items-center justify-between gap-3 ${
                darkMode
                  ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-xl hover:shadow-black/30 shadow-lg shadow-black/20'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <TechIcon name={skill.name} size={22} darkMode={darkMode} />
                <h4 className={`font-bold text-sm sm:text-base leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {skill.name}
                </h4>
              </div>
              {skill.highlight && (
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase border shrink-0 ${
                  darkMode ? 'bg-[#15244F] text-[#B3C7FF] border-[#263E80]' : 'bg-[#0c142b]/[0.06] text-[#0c142b] border-[#0c142b]/20'
                }`}>
                  Core
                </span>
              )}
            </div>
          ))}
        </div>

        {/* All Tech Stack Ecosystem with Icons */}
        <div className={`mt-16 p-8 rounded-3xl border text-left ${
          darkMode ? 'bg-[#0c142b]/80 border-[#1C2B57]' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Full Technology Ecosystem
              </h3>
              <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Official languages, frameworks, state managers & cloud tools used across projects.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {ecosystemTechs.map((techName, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-4 py-2 rounded-2xl border transition-all hover:scale-105 ${
                  darkMode
                    ? 'bg-[#080D1D] border-[#1C2B57] text-slate-200 hover:border-[#4F75E8]/60 hover:bg-[#15244F]'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-[#0c142b]/40 hover:bg-[#0c142b]/[0.05]'
                }`}
              >
                <TechIcon name={techName} size={18} darkMode={darkMode} />
                <span className="text-xs font-semibold">
                  {techName}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
