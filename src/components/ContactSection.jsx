import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalDetails } from '../data/portfolioData';

export default function ContactSection({ darkMode }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-blue-950/60 border border-blue-800/60 text-blue-400' : 'bg-slate-100 border border-slate-300 text-slate-900'
          }`}>
            <Mail size={14} /> Get In Touch
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Let's Build Something <span className={darkMode ? 'text-blue-400' : 'text-blue-900 underline decoration-2 underline-offset-4'}>Extraordinary Together</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you have a new Flutter app project, a full-stack engineering role, or a consultation query — feel free to connect!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Column: Direct Contact Info & Copy Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#111827]/90 border-slate-800/90 shadow-xl' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#0B0F19] border-blue-900/40 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-900'}`}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">Email Address</span>
                    <a href={`mailto:${personalDetails.email}`} className={`font-semibold text-sm sm:text-base transition-colors ${darkMode ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-900'}`}>
                      {personalDetails.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.email, 'email')}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    copiedField === 'email'
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : darkMode ? 'bg-[#0B0F19] border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#111827]/90 border-slate-800/90 shadow-xl' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#0B0F19] border-blue-900/40 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-900'}`}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">Direct Phone</span>
                    <a href={`tel:${personalDetails.phone}`} className={`font-semibold text-sm sm:text-base transition-colors ${darkMode ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-900'}`}>
                      {personalDetails.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.phone, 'phone')}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    copiedField === 'phone'
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : darkMode ? 'bg-[#0B0F19] border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#111827]/90 border-slate-800/90 shadow-xl' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#0B0F19] border-blue-900/40 text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-900'}`}>
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium block">Location</span>
                  <p className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Indore / Tarana, Ujjain (M.P), India
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className={`p-6 rounded-3xl border ${
              darkMode ? 'bg-[#0E1526] border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Social Channels
              </h4>
              <div className="flex gap-4">
                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-colors shadow-md ${
                    darkMode ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/30' : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <LinkedinIcon size={18} /> LinkedIn
                </a>
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border transition-colors ${
                    darkMode ? 'bg-[#111827] border-slate-700 text-white hover:bg-slate-800' : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <GithubIcon size={18} /> GitHub
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 rounded-3xl border ${
              darkMode 
                ? 'bg-[#111827]/90 border-slate-800/90 shadow-2xl backdrop-blur-xl' 
                : 'bg-white border-slate-200 shadow-md'
            }`}>
              <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Send Me a Message
              </h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Fill out the form below and I will get back to you promptly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 my-6 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-emerald-400">Message Received!</h4>
                  <p className="text-sm text-slate-300">
                    Thank you for reaching out, Abhishek will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-blue-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-900'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-blue-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Flutter App Project / Job Opportunity"
                      className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                        darkMode
                          ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-blue-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Your Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Abhishek, I would like to discuss..."
                      className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                        darkMode
                          ? 'bg-[#0B0F19] border-slate-800 text-white focus:border-blue-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-900'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white shadow-xl transition-all hover:-translate-y-0.5 ${
                      darkMode ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/30' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
                    }`}
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
