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
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-4 ${
            darkMode ? 'bg-[#15244F] border-[#263E80] text-[#B3C7FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/20 text-[#0c142b]'
          }`}>
            <Mail size={14} /> Get In Touch
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Let's Build Something <span className={darkMode ? 'text-[#88A6FF]' : 'text-[#0c142b]'}>Extraordinary Together</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you have a Software Engineering role, a full-stack / multi-platform product, or a Gen AI & cloud project — feel free to connect!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Column: Direct Contact Info & Copy Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#0c142b] border-[#1C2B57] shadow-xl shadow-black/25' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className={`text-xs font-medium block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Email Address</span>
                    <a href={`mailto:${personalDetails.email}`} className={`font-semibold text-sm sm:text-base transition-colors ${darkMode ? 'text-white hover:text-[#88A6FF]' : 'text-slate-900 hover:text-[#0c142b]'}`}>
                      {personalDetails.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.email, 'email')}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    copiedField === 'email'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                      : darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-slate-400 hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-[#0c142b]'
                  }`}
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#0c142b] border-[#1C2B57] shadow-xl shadow-black/25' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <span className={`text-xs font-medium block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Direct Phone</span>
                    <a href={`tel:${personalDetails.phone}`} className={`font-semibold text-sm sm:text-base transition-colors ${darkMode ? 'text-white hover:text-[#88A6FF]' : 'text-slate-900 hover:text-[#0c142b]'}`}>
                      {personalDetails.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.phone, 'phone')}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    copiedField === 'phone'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                      : darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-slate-400 hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-[#0c142b]'
                  }`}
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className={`p-6 rounded-3xl border transition-all ${
              darkMode ? 'bg-[#0c142b] border-[#1C2B57] shadow-xl shadow-black/25' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-[#080D1D] border-[#1C2B57] text-[#88A6FF]' : 'bg-[#0c142b]/[0.06] border-[#0c142b]/15 text-[#0c142b]'}`}>
                  <MapPin size={22} />
                </div>
                <div>
                  <span className={`text-xs font-medium block ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Location</span>
                  <p className={`font-semibold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Indore / Tarana, Ujjain (M.P), India
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className={`p-6 rounded-3xl border ${
              darkMode ? 'bg-[#0c142b]/80 border-[#1C2B57]' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Social Channels
              </h4>
              <div className="flex gap-4">
                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm text-white transition-all shadow-md ${
                    darkMode
                      ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/30'
                      : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/20'
                  }`}
                >
                  <LinkedinIcon size={18} /> LinkedIn
                </a>
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border transition-colors ${
                    darkMode ? 'bg-[#080D1D] border-[#263E80] text-white hover:bg-[#15244F]' : 'bg-[#0c142b]/[0.05] border-[#0c142b]/25 text-[#0c142b] hover:bg-[#0c142b]/[0.1]'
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
                ? 'bg-[#0c142b] border-[#1C2B57] shadow-2xl shadow-black/30 backdrop-blur-xl' 
                : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Send Me a Message
              </h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Fill out the form below and I will get back to you promptly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 my-6 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center">
                    <Check size={24} />
                  </div>
                  <h4 className={`text-xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>Message Received!</h4>
                  <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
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
                            ? 'bg-[#080D1D] border-[#1C2B57] text-white placeholder:text-slate-500 focus:border-[#4F75E8]'
                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0c142b] focus:bg-white'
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
                            ? 'bg-[#080D1D] border-[#1C2B57] text-white placeholder:text-slate-500 focus:border-[#4F75E8]'
                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0c142b] focus:bg-white'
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
                          ? 'bg-[#080D1D] border-[#1C2B57] text-white placeholder:text-slate-500 focus:border-[#4F75E8]'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0c142b] focus:bg-white'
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
                          ? 'bg-[#080D1D] border-[#1C2B57] text-white placeholder:text-slate-500 focus:border-[#4F75E8]'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#0c142b] focus:bg-white'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer ${
                      darkMode
                        ? 'bg-[#1D357A] hover:bg-[#25449C] border border-[#4F75E8]/40 shadow-black/40'
                        : 'bg-[#0c142b] hover:bg-[#16234a] shadow-[#0c142b]/25'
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
