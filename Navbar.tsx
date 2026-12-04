import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Database, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenSheetsModal: () => void;
  onOpenCvModal: () => void;
  sheetsConfigured: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSheetsModal, onOpenCvModal, sheetsConfigured }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'about', 'services', 'skills', 'experience', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08080c]/85 backdrop-blur-md border-b border-white/8 py-3.5 shadow-2xl shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & UF Monogram */}
        <a
          href="#home"
          className="flex items-center gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-400"
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center font-display font-bold text-sm tracking-tight text-white group-hover:border-indigo-500/50 group-hover:bg-zinc-800 transition-all duration-200">
            UF
          </div>
          <span className="font-display font-semibold tracking-tight text-white text-base md:text-lg whitespace-nowrap">
            USMAN FAREED
          </span>
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-400" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`transition-colors duration-150 whitespace-nowrap relative py-1 ${
                activeSection === link.id
                  ? 'text-white font-semibold'
                  : 'hover:text-zinc-200'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Tools */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenCvModal}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all whitespace-nowrap"
            title="View & Download Curriculum Vitae"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            onClick={onOpenSheetsModal}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all whitespace-nowrap"
            title="Inspect Google Sheets Sync Configuration"
          >
            <Database className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sheets {sheetsConfigured ? '✓' : 'Setup'}</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-all shadow-md shadow-indigo-600/20 whitespace-nowrap"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenCvModal}
            className="sm:hidden px-2.5 py-1.5 text-xs font-medium text-zinc-300 bg-white/5 border border-white/10 rounded-lg"
          >
            CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white rounded-lg focus-visible:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c12] border-b border-white/10 px-6 py-6 shadow-2xl">
          <nav className="flex flex-col space-y-4 text-base font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-1.5 transition-colors ${
                  activeSection === link.id ? 'text-indigo-400 font-semibold' : 'hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-6 mt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSheetsModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-zinc-300 bg-white/5 border border-white/10 rounded-lg"
            >
              <Database className="w-4 h-4 text-indigo-400" />
              <span>Google Sheets API {sheetsConfigured ? 'Connected' : 'Setup Guide'}</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
