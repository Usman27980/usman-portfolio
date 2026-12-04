import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Compass, Lightbulb, Code2, Award, FileText } from 'lucide-react';

interface AboutProps {
  onOpenCvModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenCvModal }) => {
  return (
    <section id="about" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Lead Kicker */}
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
          <span>02</span>
          <span className="w-8 h-px bg-zinc-800" />
          <span>Biography & Vision</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-12">
          A LITTLE ABOUT ME
        </h2>

        {/* Main Grid: Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Monogram Emblem & Core Highlights */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* UF Luxury Monogram Frame */}
            <div className="relative aspect-[4/3] rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-[#070709] border border-white/10 p-8 flex flex-col justify-between overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center justify-between z-10">
                <span className="text-xs font-mono-code text-zinc-500">EST. LAHORE, PAKISTAN</span>
                <span className="text-xs font-mono-code text-indigo-400">DESIGN & DEV</span>
              </div>

              {/* UF Monogram Visual */}
              <div className="flex flex-col items-center justify-center my-4 z-10">
                <div className="w-24 h-24 rounded-2xl bg-zinc-900/90 border border-white/15 flex items-center justify-center shadow-2xl relative group">
                  <span className="font-display font-extrabold text-4xl text-transparent bg-clip-text bg-gradient-to-tr from-white via-zinc-200 to-indigo-300">
                    UF
                  </span>
                  <div className="absolute inset-0 rounded-2xl border border-indigo-500/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-3 text-sm font-semibold tracking-wide text-zinc-300 font-display">
                  USMAN FAREED
                </p>
                <p className="text-xs text-zinc-500">
                  Web Developer & Creative Designer
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 z-10">
                <span>BSCS · Computer Science</span>
                <span>Governor House VTI Alum</span>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-zinc-900/40 border border-white/5">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-white font-mono-code">100%</p>
                <p className="text-[11px] text-zinc-400">Commitment</p>
              </div>
              <div className="text-center border-x border-white/5">
                <p className="text-xl sm:text-2xl font-bold text-white font-mono-code">5+</p>
                <p className="text-[11px] text-zinc-400">Core Disciplines</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-white font-mono-code">24/7</p>
                <p className="text-[11px] text-zinc-400">Responsive Flow</p>
              </div>
            </div>

            {/* View CV Trigger */}
            <button
              onClick={onOpenCvModal}
              className="w-full py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-200 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>Inspect & Download Verified CV (PDF)</span>
            </button>
          </div>

          {/* Right Column: Editorial Narrative & Principles */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Primary Quote / Editorial Statement */}
            <div className="space-y-4">
              <p className="text-lg sm:text-xl text-zinc-200 leading-relaxed font-light">
                {PERSONAL_INFO.extendedBio}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Whether creating bespoke visual identities, building modern dynamic web solutions, or orchestrating e-commerce storefronts on WordPress and Shopify, I strive for harmony between aesthetic elegance and technical precision.
              </p>
            </div>

            {/* 4 Pillars of Mindset & Philosophy */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              
              <div className="p-5 rounded-xl bg-zinc-900/50 border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white font-display">Creative Mindset</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Viewing every project as a unique canvas. Crafting original visual motifs, balanced typography, and memorable brand collateral.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/50 border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white font-display">Development Philosophy</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Clean architecture, semantic markup, and mobile-first responsiveness. Code that is maintainable, fast, and accessible.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/50 border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white font-display">Usability & Purpose</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Design exists to serve users and drive results. Intuitive flows, clear hierarchies, and zero friction.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/50 border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white font-display">Continuous Mastery</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Currently advancing software foundations through the BSCS degree at Virtual University and practical client assignments.
                </p>
              </div>

            </div>

            {/* Unboxed Metadata Strip */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
              <span className="text-zinc-300 font-medium">Core Focus:</span>
              <span>Web Development</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Brand Identity</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>WordPress & Shopify</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>Visual Communication</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
