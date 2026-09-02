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
      darkMode ? 'bg-[#070A10] border-slate-800 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-400'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl p-0.5 bg-slate-900 border border-slate-700 shadow-md overflow-hidden shrink-0">
              <img
                src={personalDetails.profileImage}
                alt={personalDetails.name}
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div className="text-left">
              <span className="font-bold text-white text-base block">
                Abhishek Kachhawa
              </span>
              <span className="text-xs text-blue-400 block font-medium">
                Sr. Flutter Developer & Full-Stack Engineer
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-blue-400 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            <a
              href={encodeURI(personalDetails.resumeUrl)}
              download="Abhishek_Kachhawa_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 font-bold hover:underline flex items-center gap-1"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-[#111827] border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition-all shadow-md"
            title="Back to Top"
          >
            <ArrowUp size={18} />
          </button>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Abhishek Kachhawa. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Tailwind CSS & Flutter Mindset
          </p>
        </div>

      </div>
    </footer>
  );
}
