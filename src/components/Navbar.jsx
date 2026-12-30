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
          ? 'bg-[#070B18]/90 backdrop-blur-xl border-b border-[#1C2B57] shadow-lg shadow-black/30 py-3' 
          : 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className={`w-10 h-10 rounded-xl p-0.5 border shadow-md group-hover:scale-105 transition-transform overflow-hidden shrink-0 ${
              darkMode ? 'bg-[#0c142b] border-[#263E80]' : 'bg-white border-[#0c142b]/25'
            }`}>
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
              <span className={`text-xs font-semibold block ${darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}`}>
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md transition-colors ${
            darkMode 
              ? 'bg-[#0c142b]/95 border-[#1C2B57] shadow-lg shadow-black/25' 
              : 'bg-white/90 border-slate-200 shadow-sm'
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
                        ? 'bg-[#1D357A] text-white font-semibold border border-[#4F75E8]/40 shadow-md shadow-black/40'
                        : 'bg-[#0c142b] text-white font-semibold shadow-md shadow-[#0c142b]/25'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-[#15244F]'
                        : 'text-slate-600 hover:text-[#0c142b] hover:bg-[#0c142b]/[0.06] font-semibold'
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
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                darkMode 
                  ? 'bg-[#0c142b] border-[#1C2B57] text-amber-400 hover:bg-[#15244F] hover:border-[#4F75E8]/50' 
                  : 'bg-white border-slate-200 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b]/40 shadow-sm'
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
                  ? 'bg-[#0c142b] border-[#263E80] text-slate-200 hover:bg-[#15244F] hover:border-[#4F75E8]/60 shadow-sm'
                  : 'bg-white border-[#0c142b]/30 text-[#0c142b] hover:bg-[#0c142b]/[0.06] hover:border-[#0c142b] shadow-sm'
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
                  ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/40'
                  : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/25'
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
                  ? 'bg-[#0c142b] border-[#1C2B57] text-amber-400' 
                  : 'bg-white border-slate-200 text-[#0c142b] shadow-sm'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl border transition-all ${
                darkMode 
                  ? 'bg-[#0c142b] border-[#1C2B57] text-slate-300' 
                  : 'bg-white border-slate-200 text-[#0c142b] shadow-sm'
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
          darkMode ? 'bg-[#070B18] border-[#1C2B57]' : 'bg-white border-slate-200'
        }`}>
          <div className="flex flex-col gap-2 text-left">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? darkMode ? 'bg-[#1D357A] text-white font-bold border border-[#4F75E8]/40 shadow-md' : 'bg-[#0c142b] text-white font-bold shadow-md'
                    : darkMode
                      ? 'text-slate-300 hover:bg-[#0c142b]'
                      : 'text-slate-700 hover:bg-[#0c142b]/[0.06] font-semibold'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className={`flex flex-col gap-2 pt-3 border-t ${darkMode ? 'border-[#1C2B57]' : 'border-slate-200'}`}>
              <a
                href={encodeURI(personalDetails.resumeUrl)}
                download="Abhishek_Kachhawa_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-bold ${
                  darkMode ? 'bg-[#0c142b] border border-[#263E80] text-slate-200' : 'border border-[#0c142b]/30 bg-[#0c142b]/[0.06] text-[#0c142b]'
                }`}
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-center px-4 py-3 rounded-xl text-base font-bold text-white shadow-md ${
                  darkMode ? 'bg-[#1D357A] border border-[#4F75E8]/40' : 'bg-[#0c142b]'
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
