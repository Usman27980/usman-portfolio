import React from 'react';
import { X, Printer, Download, GraduationCap, Briefcase, Award, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA, CERTIFICATION_DATA, EXPERIENCE_DATA, CONFIRMED_SKILLS } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider font-mono-code text-indigo-400 font-semibold">
              Curriculum Vitae Document
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Content */}
        <div className="p-8 sm:p-12 space-y-8 bg-zinc-950 text-zinc-100 max-h-[75vh] overflow-y-auto print:max-h-none print:overflow-visible print:bg-white print:text-black">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-lg text-indigo-300 font-serif-luxury italic mt-1 print:text-indigo-800">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-xs text-zinc-400 mt-2 max-w-lg leading-relaxed print:text-zinc-600">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            <div className="text-xs space-y-1.5 text-zinc-400 font-mono-code print:text-zinc-700 shrink-0">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{PERSONAL_INFO.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{PERSONAL_INFO.phoneFormatted}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>{PERSONAL_INFO.location}</span>
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider font-mono-code text-indigo-400 font-semibold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h3>

            <div className="space-y-4">
              {EDUCATION_DATA.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-indigo-500/30 pl-4 py-0.5">
                  <div className="flex flex-wrap items-center justify-between text-xs">
                    <span className="font-bold text-white print:text-black text-sm">{edu.degree}</span>
                    <span className="text-zinc-400 font-mono-code">{edu.period}</span>
                  </div>
                  <p className="text-xs text-indigo-300 print:text-indigo-700">{edu.institution}</p>
                  <p className="text-xs text-zinc-400 mt-1 print:text-zinc-600">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Diploma & Certification */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider font-mono-code text-amber-400 font-semibold flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Diploma & Professional Certification</span>
            </h3>

            <div className="border-l-2 border-amber-500/40 pl-4 py-0.5">
              <div className="flex flex-wrap items-center justify-between text-xs">
                <span className="font-bold text-white print:text-black text-sm">{CERTIFICATION_DATA.diploma}</span>
                <span className="text-zinc-400 font-mono-code">{CERTIFICATION_DATA.period} · ({CERTIFICATION_DATA.duration})</span>
              </div>
              <p className="text-xs text-amber-300 print:text-amber-800">{CERTIFICATION_DATA.institute}</p>
              <p className="text-xs text-zinc-400 mt-1 print:text-zinc-600">{CERTIFICATION_DATA.description}</p>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider font-mono-code text-indigo-400 font-semibold flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Experience</span>
            </h3>

            {EXPERIENCE_DATA.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-indigo-500/30 pl-4 py-0.5">
                <div className="flex flex-wrap items-center justify-between text-xs">
                  <span className="font-bold text-white print:text-black text-sm">{exp.role}</span>
                  <span className="text-zinc-400 font-mono-code">{exp.dates}</span>
                </div>
                <p className="text-xs text-indigo-300 print:text-indigo-700">{exp.organization}</p>
                <p className="text-xs text-zinc-400 mt-1 print:text-zinc-600">{exp.description}</p>
              </div>
            ))}
          </div>

          {/* Confirmed Skills */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider font-mono-code text-emerald-400 font-semibold flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Verified Skills</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CONFIRMED_SKILLS.map((skill, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-xs text-zinc-300 print:bg-zinc-100 print:text-black">
                  <p className="font-semibold text-white print:text-black">{skill.name}</p>
                  <p className="text-[10px] text-zinc-500 font-mono-code">{skill.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Notice for PDF file placement */}
          <div className="pt-6 border-t border-white/10 text-xs text-zinc-500 print:hidden">
            <p>
              To enable direct one-click static PDF file downloads in production, drop your physical <code>usman_fareed_cv.pdf</code> into the <code>/public</code> directory.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-zinc-900/60 flex items-center justify-between print:hidden">
          <span className="text-xs text-zinc-500 font-mono-code">Status: Verified Academic & Career Record</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
