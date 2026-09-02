import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight, Download } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const currentSection = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? darkMode 
          ? 'bg-[#0A0E17]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl py-3' 
          : 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl p-0.5 bg-slate-900 border border-slate-700/80 shadow-md group-hover:scale-105 transition-transform overflow-hidden shrink-0">
              <img
                src={personalDetails.profileImage}
                alt={personalDetails.name}
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div className="text-left">
              <span className={`font-bold text-lg tracking-tight block ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Abhishek Kachhawa
              </span>
              <span className={`text-xs font-semibold block ${darkMode ? 'text-blue-400' : 'text-blue-900'}`}>
                Sr. Flutter Developer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md transition-colors ${
            darkMode 
              ? 'bg-[#111827]/90 border-slate-800/80 shadow-lg' 
              : 'bg-slate-100 border-slate-200 shadow-sm'
          }`}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? darkMode
                        ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30 scale-105'
                        : 'bg-slate-900 text-white font-bold shadow-md scale-105'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80 font-semibold'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-[#111827] border-slate-800 text-amber-400 hover:bg-slate-800 hover:border-slate-700' 
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 shadow-sm'
              }`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Download Resume Button */}
            <a
              href={encodeURI(personalDetails.resumeUrl)}
              download="Abhishek_Kachhawa_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                darkMode
                  ? 'bg-[#111827] border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-slate-500 shadow-sm'
                  : 'bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white shadow-sm'
              }`}
              title="Download Resume PDF"
            >
              <Download size={15} />
              Resume
            </a>

            {/* Contact CTA */}
            <a
              href="#contact"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 active:translate-y-0 ${
                darkMode
                  ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30'
                  : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
              }`}
            >
              Hire Me
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-[#111827] border-slate-800 text-amber-400' 
                  : 'bg-white border-slate-200 text-slate-700 shadow-sm'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-[#111827] border-slate-800 text-slate-300' 
                  : 'bg-white border-slate-200 text-slate-700 shadow-sm'
              }`}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-4 pt-4 pb-6 border-b shadow-xl ${
          darkMode ? 'bg-[#0A0E17] border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex flex-col gap-2 text-left">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? darkMode ? 'bg-blue-600 text-white font-bold shadow-md' : 'bg-slate-900 text-white font-bold shadow-md'
                    : darkMode
                      ? 'text-slate-300 hover:bg-slate-900'
                      : 'text-slate-700 hover:bg-slate-100 font-semibold'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-800/40">
              <a
                href={encodeURI(personalDetails.resumeUrl)}
                download="Abhishek_Kachhawa_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-bold ${
                  darkMode ? 'bg-[#111827] border border-slate-700 text-slate-200' : 'border-2 border-slate-900 text-slate-900'
                }`}
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-center px-4 py-3 rounded-xl text-base font-bold text-white shadow-md ${
                  darkMode ? 'bg-blue-600' : 'bg-slate-900'
                }`}
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
