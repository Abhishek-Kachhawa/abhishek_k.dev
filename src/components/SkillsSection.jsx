import React, { useState } from 'react';
import { Cpu, Smartphone, Code, Database, Terminal } from 'lucide-react';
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
      default: return <Code size={20} />;
    }
  };

  const ecosystemTechs = [
    "Flutter", "Dart", "Provider", "GetX", "BLoC", "Riverpod", "React.js", "Node.js & Express.js", 
    "Adonis.js", "Tailwind CSS", "MongoDB", "MySQL", "Hive & SQLite Local DB", "Firebase (Auth, FCM, Firestore)", "Socket.IO & Realtime Chat", 
    "Google Maps Integration", "Razorpay Payment Gateway", "REST APIs Integration", "Java", "Kotlin (Android)", "Swift (iOS)", "JavaScript / TypeScript", "Git & GitHub", "Postman"
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <Cpu size={14} /> Skills & Expertise
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Technical <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Capabilities & Tech Stack</span>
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
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? darkMode
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                      : 'bg-slate-900 text-white shadow-lg scale-105'
                    : darkMode
                      ? 'bg-[#111827] border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skill Cards with Brand Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {skillCategories[activeCategory].skills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'bg-[#111827]/90 border-slate-800/90 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 shadow-xl'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <TechIcon name={skill.name} size={22} darkMode={darkMode} />
                  <div>
                    <h4 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {skill.name}
                    </h4>
                    <span className="text-xs font-mono text-slate-400">
                      {skill.level}% Proficiency
                    </span>
                  </div>
                </div>
                {skill.highlight && (
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase border ${
                    darkMode ? 'bg-blue-950/80 text-blue-400 border-blue-800/60' : 'bg-slate-100 text-slate-900 border-slate-300'
                  }`}>
                    Core Skill
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div className={`w-full h-2.5 rounded-full overflow-hidden p-0.5 border ${
                darkMode ? 'bg-[#0B0F19] border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}>
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    darkMode ? 'bg-blue-500 shadow-sm shadow-blue-500/50' : 'bg-slate-900'
                  }`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* All Tech Stack Ecosystem with Icons */}
        <div className={`mt-16 p-8 rounded-3xl border text-left ${
          darkMode ? 'bg-[#0E1526] border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Full Technology Ecosystem
              </h3>
              <p className="text-xs text-slate-400 mt-1">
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
                    ? 'bg-[#111827] border-slate-800 text-slate-200 hover:border-blue-500/50 hover:bg-slate-800'
                    : 'bg-white border-slate-200 text-slate-800 shadow-sm hover:border-slate-400'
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
