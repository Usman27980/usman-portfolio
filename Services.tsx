import React from 'react';
import { SERVICES } from '../data/portfolioData';
import { Code2, Palette, Sparkles, Layout, ShoppingBag, ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  onContactClick: () => void;
}

const iconMap = {
  Code2,
  Palette,
  Sparkles,
  Layout,
  ShoppingBag,
};

export const Services: React.FC<ServicesProps> = ({ onContactClick }) => {
  return (
    <section id="services" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>03</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              WHAT I DO
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Delivering high-end solutions across creative design and modern web development to help brands make an enduring impression.
          </p>
        </div>

        {/* 5 Premium Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Code2;
            const isWide = index === 0;

            return (
              <div
                key={service.id}
                className={`group relative rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/10 hover:border-white/20 p-8 flex flex-col justify-between transition-all duration-300 shadow-lg ${
                  isWide ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-zinc-900/70 to-zinc-950/80' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800/80 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-colors duration-200">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono-code text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-indigo-200 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-mono-code mb-3">Key Deliverables</p>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="text-xs text-zinc-400 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-indigo-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={onContactClick}
                    className="mt-6 flex items-center gap-1 text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors"
                  >
                    <span>Request proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
