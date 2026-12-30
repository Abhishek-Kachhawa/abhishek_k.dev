import React from 'react';
import { Smartphone, Code, Play, Layers, ArrowRight, Download, Mail, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalDetails } from '../data/portfolioData';

export default function HeroSection({ darkMode }) {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Bio & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Pill */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold tracking-wide uppercase mb-6 ${darkMode
                ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]'
                : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b] shadow-xs'
              }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Software Engineer • Full-Stack, Multi-Platform & Gen AI</span>
            </div>

            {/* Main Headline */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 ${darkMode ? 'text-white' : 'text-slate-900'
              }`}>
              Hi, I'm <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Abhishek</span>
              <br />
              <span className={`text-2xl sm:text-4xl lg:text-5xl font-bold block mt-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                Software Engineer & Full-Stack Developer
              </span>
            </h1>

            {/* Tagline / Summary */}
            <p className={`text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl ${darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
              {personalDetails.tagline} Proficient in <span className={`${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'} font-bold`}>Flutter (Android, iOS, Web, Windows & Desktop), Android (Kotlin), Java, Express.js, Adonis.js, React.js, PostgreSQL, Docker, Kubernetes, Gen AI & MCP</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href={encodeURI(personalDetails.resumeUrl)}
                download="Abhishek_Kachhawa_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 ${
                  darkMode
                    ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/40'
                    : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/25'
                }`}
              >
                <Download size={18} />
                Download Resume
              </a>

              <a
                href="#projects"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold border transition-all ${darkMode
                    ? 'bg-[#0c142b] border-[#263E80] text-slate-200 hover:bg-[#15244F] hover:border-[#4F75E8]/60'
                    : 'bg-white border-[#0c142b]/30 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b] shadow-sm'
                  }`}
              >
                Explore Projects
                <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold border transition-all ${darkMode
                    ? 'bg-[#0c142b]/70 border-[#1C2B57] text-slate-300 hover:bg-[#15244F] hover:text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-[#0c142b]/[0.06] hover:text-[#0c142b] shadow-sm'
                  }`}
              >
                <Mail size={18} />
                Contact Me
              </a>
            </div>

            {/* Social & Contact Links */}
            <div className={`flex items-center gap-6 pt-4 border-t w-full ${darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
              }`}>
              <span className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Connect With Me
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 ${darkMode
                      ? 'bg-[#0c142b] border-[#1C2B57] text-slate-300 hover:text-[#88A6FF] hover:border-[#4F75E8]/60'
                      : 'bg-white border-slate-200 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b]/40 shadow-sm'
                    }`}
                  title="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 ${darkMode
                      ? 'bg-[#0c142b] border-[#1C2B57] text-slate-300 hover:text-[#88A6FF] hover:border-[#4F75E8]/60'
                      : 'bg-white border-slate-200 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b]/40 shadow-sm'
                    }`}
                  title="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={`mailto:${personalDetails.email}`}
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 ${darkMode
                      ? 'bg-[#0c142b] border-[#1C2B57] text-slate-300 hover:text-[#88A6FF] hover:border-[#4F75E8]/60'
                      : 'bg-white border-slate-200 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b]/40 shadow-sm'
                    }`}
                  title="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Mobile / Code Display Card */}
          <div className="lg:col-span-5 relative flex justify-center">

            {/* Frame */}
            <div className={`relative w-full max-w-md p-6 rounded-3xl border transition-all animate-float ${darkMode
                ? 'bg-[#0c142b] border-[#1C2B57] shadow-2xl shadow-black/50'
                : 'bg-white border-slate-200/90 shadow-xl shadow-[#0c142b]/5'
              }`}>

              {/* Top Header Controls */}
              <div className={`flex items-center justify-between pb-4 mb-4 border-b ${darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
                }`}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className={`text-xs font-mono font-bold flex items-center gap-1 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'
                  }`}>
                  <Sparkles size={12} /> Software Engineering & AI
                </span>
              </div>

              {/* Developer Badge Card */}
              <div className={`p-4 rounded-2xl border mb-4 flex items-center gap-4 ${darkMode ? 'bg-[#080D1D] border-[#1C2B57]' : 'bg-[#0c142b]/[0.04] border-[#0c142b]/15'
                }`}>
                <div className="relative group shrink-0">
                  <div className={`w-16 h-16 rounded-2xl p-0.5 border-2 shadow-md overflow-hidden ${
                    darkMode ? 'bg-[#0c142b] border-[#4F75E8]/50' : 'bg-white border-[#0c142b]/25'
                  }`}>
                    <img
                      src={personalDetails.profileImage}
                      alt={personalDetails.name}
                      className="w-full h-full object-cover rounded-[14px] transform group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className={`absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 rounded-full shadow ${
                    darkMode ? 'border-[#0c142b]' : 'border-white'
                  }`} title="Available for Hire" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h4 className={`font-bold text-base flex items-center gap-1.5 truncate ${darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                    {personalDetails.name}
                    <ShieldCheck size={16} className={darkMode ? "text-[#88A6FF] shrink-0" : "text-[#0c142b] shrink-0"} />
                  </h4>
                  <p className={`text-xs flex items-center gap-1 font-medium truncate ${darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                    <MapPin size={12} className={darkMode ? "text-[#88A6FF] shrink-0" : "text-[#0c142b] shrink-0"} /> {personalDetails.location}
                  </p>
                </div>
              </div>

              {/* Floating Code Snippet */}
              <div className={`p-4 rounded-2xl border text-left font-mono text-xs space-y-2 mb-4 ${
                darkMode ? 'bg-[#050812] border-[#1C2B57] text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                <p className={darkMode ? "text-[#88A6FF]" : "text-[#0c142b]"}><span className={darkMode ? "text-slate-400" : "text-slate-500"}>const</span> engineer = &#123;</p>
                <p className="pl-4"><span className={darkMode ? "text-slate-400" : "text-slate-500"}>role:</span> <span className={darkMode ? "text-emerald-400" : "text-emerald-700"}>'Software Engineer'</span>,</p>
                <p className="pl-4"><span className={darkMode ? "text-slate-400" : "text-slate-500"}>flutter:</span> [<span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Android'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'iOS'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Web'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Windows'</span>],</p>
                <p className="pl-4"><span className={darkMode ? "text-slate-400" : "text-slate-500"}>backend:</span> [<span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Express.js'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Adonis.js'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'Java'</span>],</p>
                <p className="pl-4"><span className={darkMode ? "text-slate-400" : "text-slate-500"}>data:</span> [<span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'PostgreSQL'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'MySQL'</span>, <span className={darkMode ? "text-[#B3C7FF]" : "text-[#0c142b]"}>'MongoDB'</span>],</p>
                <p className="pl-4"><span className={darkMode ? "text-slate-400" : "text-slate-500"}>cloudAI:</span> [<span className={darkMode ? "text-indigo-300" : "text-indigo-700"}>'Docker'</span>, <span className={darkMode ? "text-indigo-300" : "text-indigo-700"}>'K8s'</span>, <span className={darkMode ? "text-indigo-300" : "text-indigo-700"}>'Gen AI'</span>, <span className={darkMode ? "text-indigo-300" : "text-indigo-700"}>'MCP'</span>]</p>
                <p>&#125;;</p>
              </div>

              {/* Live App Badge Showcase */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border text-left ${darkMode ? 'bg-[#080D1D] border-[#1C2B57]' : 'bg-[#0c142b]/[0.05] border-[#0c142b]/15'
                  }`}>
                  <div className={`font-extrabold text-xl ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>15+</div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Production Apps</div>
                </div>
                <div className={`p-3 rounded-xl border text-left ${darkMode ? 'bg-[#080D1D] border-[#1C2B57]' : 'bg-[#0c142b]/[0.05] border-[#0c142b]/15'
                  }`}>
                  <div className={`font-extrabold text-xl ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>All Platforms</div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Mobile, Web & Desktop</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {personalDetails.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${darkMode
                  ? 'bg-[#0c142b] border-[#1C2B57] hover:border-[#4F75E8]/60 hover:shadow-lg hover:shadow-black/30'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-[#0c142b]/35'
                }`}
            >
              <div className={`text-3xl sm:text-4xl font-extrabold mb-1 ${darkMode ? 'text-white' : 'text-[#0c142b]'}`}>
                {stat.value}
              </div>
              <div className={`text-xs sm:text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
