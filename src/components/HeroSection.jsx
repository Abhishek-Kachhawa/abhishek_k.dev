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
                ? 'bg-blue-950/60 border-blue-800/60 text-blue-400'
                : 'bg-slate-100 border-slate-300 text-slate-900 shadow-sm'
              }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Senior Mobile & Full-Stack Roles</span>
            </div>

            {/* Main Headline */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 ${darkMode ? 'text-white' : 'text-slate-900'
              }`}>
              Hi, I'm <span className={darkMode ? 'text-blue-400' : 'text-slate-900 underline decoration-blue-600 decoration-4 underline-offset-8'}>Abhishek</span>
              <br />
              <span className="text-2xl sm:text-4xl lg:text-5xl font-bold opacity-90 block mt-2">
                Sr. Flutter & Full-Stack Developer
              </span>
            </h1>

            {/* Tagline / Summary */}
            <p className={`text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl ${darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
              {personalDetails.tagline} Proficient in <span className={`${darkMode ? 'text-blue-400' : 'text-slate-900'} font-bold`}>Flutter, Dart, React.js, Express.js, Firebase & Socket.IO</span> with expertise in delivering high-performance Android, iOS, and Web platforms.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href={encodeURI(personalDetails.resumeUrl)}
                download="Abhishek_Kachhawa_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white shadow-xl transition-all hover:-translate-y-0.5 ${
                  darkMode ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
                }`}
              >
                <Download size={18} />
                Download Resume
              </a>

              <a
                href="#projects"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold border-2 transition-all ${darkMode
                    ? 'bg-[#111827] border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-500'
                    : 'bg-white border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white shadow-sm'
                  }`}
              >
                Explore Projects
                <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold border transition-all ${darkMode
                    ? 'bg-[#111827]/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                  }`}
              >
                <Mail size={18} />
                Contact Me
              </a>
            </div>

            {/* Social & Contact Links */}
            <div className={`flex items-center gap-6 pt-4 border-t w-full ${darkMode ? 'border-slate-800' : 'border-slate-200'
              }`}>
              <span className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Connect With Me
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 ${darkMode
                      ? 'bg-[#111827] border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 shadow-sm'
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
                      ? 'bg-[#111827] border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 shadow-sm'
                    }`}
                  title="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={`mailto:${personalDetails.email}`}
                  className={`p-2.5 rounded-xl border transition-all hover:scale-110 ${darkMode
                      ? 'bg-[#111827] border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 shadow-sm'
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
            <div className={`relative w-full max-w-md p-6 rounded-3xl border shadow-2xl transition-all animate-float ${darkMode
                ? 'bg-[#111827]/90 border-slate-800 shadow-2xl shadow-black/50'
                : 'bg-white border-slate-200/90 shadow-xl'
              }`}>

              {/* Top Header Controls */}
              <div className={`flex items-center justify-between pb-4 mb-4 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'
                }`}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-600" />
                  <div className="w-3 h-3 rounded-full bg-slate-500" />
                  <div className="w-3 h-3 rounded-full bg-slate-400" />
                </div>
                <span className={`text-xs font-mono font-bold flex items-center gap-1 ${darkMode ? 'text-blue-400' : 'text-slate-900'
                  }`}>
                  <Sparkles size={12} /> Flutter & React Native
                </span>
              </div>

              {/* Developer Badge Card */}
              <div className={`p-4 rounded-2xl border mb-4 flex items-center gap-4 ${darkMode ? 'bg-[#0B0F19] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                <div className="relative group shrink-0">
                  <div className="w-16 h-16 rounded-2xl p-0.5 bg-slate-900 border-2 border-blue-500/40 shadow-md overflow-hidden">
                    <img
                      src={personalDetails.profileImage}
                      alt={personalDetails.name}
                      className="w-full h-full object-cover rounded-[14px] transform group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full shadow" title="Available for Hire" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h4 className={`font-bold text-base flex items-center gap-1.5 truncate ${darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                    {personalDetails.name}
                    <ShieldCheck size={16} className={darkMode ? "text-blue-400 shrink-0" : "text-slate-900 shrink-0"} />
                  </h4>
                  <p className={`text-xs flex items-center gap-1 font-medium truncate ${darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                    <MapPin size={12} className={darkMode ? "text-blue-400 shrink-0" : "text-slate-700 shrink-0"} /> {personalDetails.location}
                  </p>
                </div>
              </div>

              {/* Floating Code Snippet */}
              <div className={`p-4 rounded-2xl border text-left font-mono text-xs space-y-2 mb-4 ${darkMode ? 'bg-[#070A10] border-slate-800/80 text-slate-300' : 'bg-slate-900 text-slate-200 border-slate-800'
                }`}>
                <p className="text-blue-400"><span className="text-slate-400">const</span> developer = &#123;</p>
                <p className="pl-4"><span className="text-slate-400">role:</span> <span className="text-emerald-400">'Sr. Flutter Developer'</span>,</p>
                <p className="pl-4"><span className="text-slate-400">liveApps:</span> <span className="text-amber-400">15</span>,</p>
                <p className="pl-4"><span className="text-slate-400">stack:</span> [<span className="text-blue-300">'Flutter'</span>, <span className="text-blue-300">'Dart'</span>, <span className="text-blue-300">'React'</span>, <span className="text-blue-300">'Node'</span>],</p>
                <p className="pl-4"><span className="text-slate-400">stateMgmt:</span> [<span className="text-blue-300">'Provider'</span>, <span className="text-blue-300">'GetX'</span>, <span className="text-blue-300">'BLoC'</span>],</p>
                <p className="pl-4"><span className="text-slate-400">realTime:</span> <span className="text-sky-300">'Socket.IO & FCM'</span></p>
                <p>&#125;;</p>
              </div>

              {/* Live App Badge Showcase */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border text-left ${darkMode ? 'bg-[#0B0F19] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                  <div className={`font-extrabold text-xl ${darkMode ? 'text-blue-400' : 'text-slate-900'}`}>15+</div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Play Store Apps</div>
                </div>
                <div className={`p-3 rounded-xl border text-left ${darkMode ? 'bg-[#0B0F19] border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                  <div className={`font-extrabold text-xl ${darkMode ? 'text-blue-400' : 'text-slate-900'}`}>2+ Yrs</div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Experience</div>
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
                  ? 'bg-[#111827]/90 border-slate-800 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
                }`}
            >
              <div className={`text-3xl sm:text-4xl font-extrabold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {stat.value}
              </div>
              <div className={`text-xs sm:text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-700'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
