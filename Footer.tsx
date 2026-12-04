import React from 'react';
import { ArrowUp, Heart, Database, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenSheetsModal: () => void;
  onOpenCvModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSheetsModal, onOpenCvModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#060608] py-16 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center font-display font-bold text-sm tracking-tight text-white">
                UF
              </div>
              <span className="font-display font-bold tracking-tight text-white text-lg">
                USMAN FAREED
              </span>
            </div>
            
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Web Developer & Creative Designer crafting distinctive digital experiences, responsive websites, and brand identities with precision and taste.
            </p>

            <p className="text-xs text-zinc-500 font-mono-code">
              Lahore, Pakistan · Available Worldwide
            </p>
          </div>

          {/* Quick Navigation (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-mono-code uppercase tracking-wider text-zinc-400 font-semibold">
              Index
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-zinc-400">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#education" className="hover:text-white transition-colors">Education</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          {/* Integration & CV Actions (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono-code uppercase tracking-wider text-zinc-400 font-semibold">
              Resources
            </p>
            <div className="space-y-2 text-xs">
              <button
                onClick={onOpenSheetsModal}
                className="w-full text-left py-1.5 text-zinc-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5 text-indigo-400" />
                <span>Google Sheets API Guide</span>
              </button>
              <button
                onClick={onOpenCvModal}
                className="w-full text-left py-1.5 text-zinc-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-zinc-400" />
                <span>Verified CV Document</span>
              </button>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                WhatsApp Direct Message →
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Usman Fareed. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="font-mono-code">Designed & Built for Vercel</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-zinc-200 transition-colors cursor-pointer"
              aria-label="Back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
