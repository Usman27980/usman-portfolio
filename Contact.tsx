import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, AlertCircle, Sparkles, ExternalLink, Database } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData, SheetsStatus } from '../types';

interface ContactProps {
  onOpenSheetsModal: () => void;
  sheetsStatus: SheetsStatus | null;
}

export const Contact: React.FC<ContactProps> = ({ onOpenSheetsModal, sheetsStatus }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    subject: '',
    message: '',
    _gotcha: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 2) {
      errors.subject = 'Subject must be at least 2 characters.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      errors.message = 'Message must be at least 5 characters.';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage("Thank you for reaching out! Your message has been received successfully. I'll get back to you soon.");
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          subject: '',
          message: '',
          _gotcha: '',
        });
        setValidationErrors({});
        
        // Trigger celebration confetti
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#6366f1', '#38bdf8', '#ffffff']
          });
        } catch {
          // ignore if canvas not supported
        }
      } else {
        if (data.code === 'CONFIG_REQUIRED') {
          setErrorMessage(
            "Google Sheets credentials are not yet configured in your environment. Please view the Google Sheets Setup Guide to connect your sheet, or reach out directly via WhatsApp/Email."
          );
        } else {
          setErrorMessage(data.error || 'Failed to submit form. Please try again or reach out directly via WhatsApp.');
        }
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage('Network error occurred while submitting. Please check your connection or send a direct email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>08</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Get In Touch</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-lg text-zinc-300 font-light mt-2">
              Let's create something extraordinary together.
            </p>
          </div>

          {/* Google Sheets Sync Status Tag */}
          <button
            onClick={onOpenSheetsModal}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Database className="w-3.5 h-3.5 text-indigo-400" />
            <span>
              Google Sheets API: {sheetsStatus?.isConfigured ? '🟢 Connected' : '⚙️ Setup Required'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-6">
              <h3 className="text-xl font-display font-bold text-white">
                Direct Contact Information
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Available for worldwide remote contracts, brand identity design, custom WordPress/Shopify development, and full-stack web projects.
              </p>

              <div className="space-y-4 pt-2">
                
                {/* Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-zinc-950/60 border border-white/5 hover:border-indigo-500/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] text-zinc-500 font-mono-code block">Email Address</span>
                    <span className="text-sm font-medium text-white truncate block group-hover:text-indigo-200">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* WhatsApp & Phone */}
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-zinc-950/60 border border-white/5 hover:border-emerald-500/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-zinc-500 font-mono-code block">Phone & WhatsApp (Click to Chat)</span>
                    <span className="text-sm font-medium text-white group-hover:text-emerald-200">
                      {PERSONAL_INFO.phoneFormatted}
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-950/60 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-zinc-500 font-mono-code block">Location</span>
                    <span className="text-sm font-medium text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>

              </div>

              {/* Direct Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white text-center transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>Send Direct Email</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white text-center transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>

            {/* Social Links Bar */}
            <div className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5">
              <span className="text-xs font-mono-code uppercase tracking-wider text-zinc-400 block mb-3">
                Professional Profiles
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>Behance</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center justify-between"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: High-Converting Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/10 shadow-2xl relative">
              
              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Submissions are automatically routed to Google Sheets & notification channels.
                </p>
              </div>

              {/* Success Notification */}
              {successMessage && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-200 text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Message Sent Successfully</p>
                    <p className="mt-1">{successMessage}</p>
                  </div>
                </div>
              )}

              {/* Error Notification */}
              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-200 text-xs sm:text-sm">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">Form Submission Note</p>
                    <p className="mt-1">{errorMessage}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={onOpenSheetsModal}
                        className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-100 text-xs font-medium underline"
                      >
                        Open Google Sheets Setup Instructions
                      </button>
                      <a
                        href={PERSONAL_INFO.socials.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-xs font-medium"
                      >
                        Send via WhatsApp Instead
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Honeypot anti-spam field (hidden from legitimate users) */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    value={formData._gotcha}
                    onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 font-mono-code mb-2">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-colors ${
                        validationErrors.fullName ? 'border-rose-500' : 'border-white/10 focus:border-indigo-400'
                      }`}
                    />
                    {validationErrors.fullName && (
                      <p className="text-[11px] text-rose-400 mt-1">{validationErrors.fullName}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 font-mono-code mb-2">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-colors ${
                        validationErrors.email ? 'border-rose-500' : 'border-white/10 focus:border-indigo-400'
                      }`}
                    />
                    {validationErrors.email && (
                      <p className="text-[11px] text-rose-400 mt-1">{validationErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone Number (Optional) */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 font-mono-code mb-2">
                      Phone Number <span className="text-zinc-500 text-[10px]">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 font-mono-code mb-2">
                      Subject <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Website Project / Brand Identity"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-colors ${
                        validationErrors.subject ? 'border-rose-500' : 'border-white/10 focus:border-indigo-400'
                      }`}
                    />
                    {validationErrors.subject && (
                      <p className="text-[11px] text-rose-400 mt-1">{validationErrors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 font-mono-code mb-2">
                    Project Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project goals, scope, and target timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-colors resize-none ${
                      validationErrors.message ? 'border-rose-500' : 'border-white/10 focus:border-indigo-400'
                    }`}
                  />
                  {validationErrors.message && (
                    <p className="text-[11px] text-rose-400 mt-1">{validationErrors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span>Submitting to Google Sheets...</span>
                  ) : (
                    <>
                      <span>Transmit Project Inquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-zinc-500 text-center font-mono-code">
                  Secured with rate limiting, server-side JWT auth, and anti-spam verification.
                </p>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
