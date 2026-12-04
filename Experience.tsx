import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>05</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Professional History</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              WORK EXPERIENCE
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Verified design tenure focused on real-world asset delivery, collaboration, and high-impact visual aesthetics.
          </p>
        </div>

        {/* Premium Timeline Layout */}
        <div className="max-w-4xl mx-auto">
          {EXPERIENCE_DATA.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 sm:pl-12 border-l border-white/10 pb-12 last:pb-0 group"
            >
              {/* Timeline Node Badge */}
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-indigo-400 group-hover:border-indigo-400 group-hover:scale-110 transition-all duration-300">
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              {/* Card Container */}
              <div className="p-8 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl">
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-mono-code text-indigo-400 font-medium">
                      {exp.organization}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-white mt-0.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-zinc-400 font-mono-code space-y-1">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {exp.dates}
                    </span>
                    <span className="text-zinc-500">Duration: {exp.duration}</span>
                  </div>
                </div>

                {/* Primary Description */}
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Key Achievements & Responsibilities */}
                <div className="pt-6 border-t border-white/5">
                  <p className="text-xs uppercase tracking-wider text-zinc-400 font-mono-code mb-3">
                    Core Contributions & Practical Scope
                  </p>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-xs sm:text-sm text-zinc-400 flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    Lahore, Pakistan
                  </span>
                  <span className="font-mono-code">Professional Reference: Available on Request</span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
