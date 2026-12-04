import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Ambient background light glows */}
      <div 
        className="pointer-events-none absolute top-1/4 -left-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] transition-transform duration-700 ease-out"
        style={{
          transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`
        }}
      />
      <div 
        className="pointer-events-none absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] transition-transform duration-700 ease-out"
        style={{
          transform: `translate(${-mousePos.x * 50}px, ${-mousePos.y * 50}px)`
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Availability & Location Bar */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for freelance & full-time roles
              </span>
              <span className="hidden sm:inline text-zinc-600">|</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Sub-kicker */}
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-zinc-400">
              Personal Portfolio & Digital Showcase
            </p>

            {/* Main Name & Architectural Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                USMAN FAREED
              </h1>
              <p className="text-xl sm:text-2xl font-serif-luxury italic text-indigo-200/90 tracking-wide font-normal">
                {PERSONAL_INFO.title}
              </p>
            </div>

            {/* Main Statement */}
            <div className="py-1">
              <h2 className="text-lg sm:text-2xl font-display font-semibold tracking-tight text-zinc-200 uppercase leading-snug">
                DESIGNING DIGITAL EXPERIENCES. <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-200 bg-clip-text text-transparent">
                  BUILDING THE FUTURE.
                </span>
              </h2>
            </div>

            {/* Supporting Bio Text */}
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
              Crafting modern websites, impactful visuals, and meaningful digital experiences. Combining thoughtful graphic design with modern frontend development.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="px-6 py-3.5 rounded-xl bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-200 transition-all shadow-xl shadow-white/5 flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-semibold text-sm border border-white/10 transition-all flex items-center gap-2"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>
            </div>

            {/* Quick Specialization Tags (Unboxed as per anti-slop guidelines) */}
            <div className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 font-mono-code">
              <span>Web Development</span>
              <span aria-hidden="true">·</span>
              <span>Brand Identity</span>
              <span aria-hidden="true">·</span>
              <span>Shopify & WordPress</span>
              <span aria-hidden="true">·</span>
              <span>Poster Design</span>
            </div>

          </div>

          {/* Right Column: Hero Visual Container */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Card Frame */}
            <div 
              className="relative w-full aspect-square max-w-[480px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/60 shadow-2xl transition-transform duration-500 ease-out group"
              style={{
                transform: `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 12}deg)`
              }}
            >
              {/* Image */}
              <img
                src="/src/assets/images/hero_luxury_geometry_1793339268219.jpg"
                alt="Luxury 3D Obsidian & Metallic Ribbon Abstract Art"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                referrerPolicy="no-referrer"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-80" />

              {/* Card Footer Badge */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-mono-code">Creative Developer</p>
                  <p className="text-sm font-semibold text-white font-display">Craft · Code · Identity</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-6">
            <span>01 / 07 SECTIONS</span>
            <span className="hidden sm:inline">LAHORIAN ROOTS · GLOBAL REACH</span>
          </div>
          <a
            href="#about"
            className="flex items-center gap-2 hover:text-zinc-300 transition-colors"
          >
            <span>Scroll down</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
