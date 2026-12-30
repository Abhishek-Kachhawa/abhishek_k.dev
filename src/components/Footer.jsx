import React from 'react';
import { ArrowUp, Mail, Heart, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalDetails } from '../data/portfolioData';

export default function Footer({ darkMode }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t transition-colors ${
      darkMode ? 'bg-[#050812] border-[#1C2B57] text-slate-400' : 'bg-white border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b ${
          darkMode ? 'border-[#1C2B57]' : 'border-slate-200'
        }`}>
          
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl p-0.5 border shadow-md overflow-hidden shrink-0 ${
              darkMode ? 'bg-[#0c142b] border-[#263E80]' : 'bg-white border-[#0c142b]/25'
            }`}>
              <img
                src={personalDetails.profileImage}
                alt={personalDetails.name}
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div className="text-left">
              <span className={`font-bold text-base block ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Abhishek Kachhawa
              </span>
              <span className={`text-xs block font-medium ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                Software Engineer & Full-Stack Developer
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#about" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>About</a>
            <a href="#skills" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>Skills</a>
            <a href="#experience" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>Experience</a>
            <a href="#projects" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>Projects</a>
            <a href="#certifications" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>Certifications</a>
            <a href="#contact" className={darkMode ? 'hover:text-[#88A6FF] transition-colors' : 'hover:text-[#0c142b] transition-colors'}>Contact</a>
            <a
              href={encodeURI(personalDetails.resumeUrl)}
              download="Abhishek_Kachhawa_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className={`font-bold hover:underline flex items-center gap-1 ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}
            >
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            className={`p-3 rounded-xl border transition-all shadow-sm cursor-pointer ${
              darkMode
                ? 'bg-[#0c142b] border-[#1C2B57] text-slate-300 hover:bg-[#15244F] hover:text-white'
                : 'bg-[#0c142b]/[0.05] border-[#0c142b]/20 text-[#0c142b] hover:bg-[#0c142b]/[0.1] hover:border-[#0c142b]/40'
            }`}
            title="Back to Top"
          >
            <ArrowUp size={18} />
          </button>

        </div>

        {/* Copyright */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 ${
          darkMode ? 'text-slate-500' : 'text-slate-500'
        }`}>
          <p>© {new Date().getFullYear()} Abhishek Kachhawa. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Tailwind CSS & Modern Engineering
          </p>
        </div>

      </div>
    </footer>
  );
}
