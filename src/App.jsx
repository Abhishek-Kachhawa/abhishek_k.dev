import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [darkMode]);

  return (
    <div className={`relative min-h-screen font-sans selection:bg-[#0c142b] selection:text-white transition-colors duration-300 ${
      darkMode ? 'bg-[#070B18] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Subtle Ambient #0c142b Theme Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className={`absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-[130px] transition-opacity duration-500 ${
          darkMode ? 'bg-[#1A2D66]/25 opacity-100' : 'bg-[#0c142b]/[0.07] opacity-100'
        }`} />
        <div className={`absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full blur-[130px] transition-opacity duration-500 ${
          darkMode ? 'bg-[#15244F]/25 opacity-100' : 'bg-[#0c142b]/[0.05] opacity-100'
        }`} />
      </div>

      {/* Sticky Top Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Page Sections */}
      <main>
        <HeroSection darkMode={darkMode} />
        <AboutSection darkMode={darkMode} />
        <SkillsSection darkMode={darkMode} />
        <ExperienceSection darkMode={darkMode} />
        <ProjectsSection darkMode={darkMode} />
        <CertificationsSection darkMode={darkMode} />
        <ContactSection darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />

    </div>
  );
}
