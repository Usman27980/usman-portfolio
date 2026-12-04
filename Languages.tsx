import React from 'react';
import { LANGUAGES_DATA } from '../data/portfolioData';
import { Globe, MessageSquare } from 'lucide-react';

export const Languages: React.FC = () => {
  return (
    <section className="py-20 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-2">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Communication</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-white">
              LANGUAGES
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm">
            Fluency across regional and international communication channels for seamless client collaboration.
          </p>
        </div>

        {/* 3 Language Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LANGUAGES_DATA.map((lang, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/10 hover:border-white/20 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono-code text-zinc-500">0{idx + 1}</span>
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h3 className="text-xl font-display font-bold text-white mb-1">
                  {lang.name}
                </h3>

                <p className="text-xs font-medium text-indigo-300 font-mono-code mb-2">
                  {lang.level}
                </p>
              </div>

              <p className="text-xs text-zinc-400 pt-3 border-t border-white/5">
                {lang.note}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
