import React from 'react';
import { EDUCATION_DATA, CERTIFICATION_DATA, VOLUNTEER_DATA } from '../data/portfolioData';
import { GraduationCap, Award, HeartHandshake, Calendar, Building, Sparkles } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>06</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Academic & Community Record</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              EDUCATION & DIPLOMAS
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Formal computer science academic training, technical certifications, and institutional volunteer contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base uppercase tracking-wider text-white font-semibold font-mono-code">
                Academic Background
              </h3>
            </div>

            <div className="space-y-6">
              {EDUCATION_DATA.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/10 hover:border-white/20 transition-all duration-200"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-mono-code text-indigo-400">
                      {item.institution}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono-code flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {item.period}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
                    {item.degree}
                  </h4>

                  {item.status && (
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        {item.status}
                      </span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Diploma / Certification Card + Volunteer Experience (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Premium Diploma & Certification Card */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-base uppercase tracking-wider text-white font-semibold font-mono-code">
                  Professional Diploma
                </h3>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-zinc-900/90 border border-amber-500/20 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono-code uppercase tracking-widest text-amber-300/80">
                    Verified Certification
                  </span>
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-300">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>

                <h4 className="text-2xl font-display font-extrabold text-white mb-2 group-hover:text-amber-200 transition-colors">
                  {CERTIFICATION_DATA.diploma}
                </h4>

                <div className="flex items-center gap-2 text-xs text-zinc-300 mb-4">
                  <Building className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{CERTIFICATION_DATA.institute}</span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {CERTIFICATION_DATA.description}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-code text-zinc-400">
                  <span>Duration: {CERTIFICATION_DATA.duration}</span>
                  <span className="text-amber-300/90">{CERTIFICATION_DATA.period}</span>
                </div>
              </div>
            </div>

            {/* Volunteer Experience */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <HeartHandshake className="w-5 h-5 text-sky-400" />
                <h3 className="text-base uppercase tracking-wider text-white font-semibold font-mono-code">
                  Volunteer & Leadership
                </h3>
              </div>

              <div className="space-y-4">
                {VOLUNTEER_DATA.map((item, vIdx) => (
                  <div
                    key={vIdx}
                    className="p-5 rounded-xl bg-zinc-900/40 border border-white/10 hover:border-sky-500/30 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between text-xs text-zinc-400 font-mono-code mb-1.5">
                      <span className="text-sky-300">{item.organizer}</span>
                      <span>{item.date}</span>
                    </div>

                    <h5 className="text-sm font-semibold text-white font-display mb-1.5">
                      {item.title}
                    </h5>

                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
