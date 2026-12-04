import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Languages } from './components/Languages';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SheetsSetupModal } from './components/SheetsSetupModal';
import { CvModal } from './components/CvModal';
import { CustomCursor } from './components/CustomCursor';
import { SheetsStatus } from './types';

export default function App() {
  const [sheetsModalOpen, setSheetsModalOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [sheetsStatus, setSheetsStatus] = useState<SheetsStatus | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const fetchSheetsStatus = async () => {
    try {
      const res = await fetch('/api/sheets-status');
      if (res.ok) {
        const data = await res.json();
        setSheetsStatus(data);
      }
    } catch {
      // In purely static preview or offline, default to unconfigured
      setSheetsStatus({
        isConfigured: false,
        hasEmail: false,
        hasKey: false,
        hasSheetId: false,
        serviceAccountEmail: null,
        sheetIdMasked: null,
      });
    }
  };

  useEffect(() => {
    fetchSheetsStatus();

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-zinc-100 selection:bg-indigo-500/30 selection:text-white">
      {/* Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500 z-[100] origin-left transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Custom Mouse Cursor for Desktop */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar
        onOpenSheetsModal={() => setSheetsModalOpen(true)}
        onOpenCvModal={() => setCvModalOpen(true)}
        sheetsConfigured={Boolean(sheetsStatus?.isConfigured)}
      />

      {/* Hero Section */}
      <Hero onExploreClick={scrollToProjects} />

      {/* About Section */}
      <About onOpenCvModal={() => setCvModalOpen(true)} />

      {/* Services Section */}
      <Services onContactClick={scrollToContact} />

      {/* Skills & Technologies Section */}
      <Skills />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Education & Certifications Section */}
      <Education />

      {/* Languages Section */}
      <Languages />

      {/* Contact Section with Google Sheets API */}
      <Contact
        onOpenSheetsModal={() => setSheetsModalOpen(true)}
        sheetsStatus={sheetsStatus}
      />

      {/* Footer */}
      <Footer
        onOpenSheetsModal={() => setSheetsModalOpen(true)}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* Google Sheets Setup Instructions Modal */}
      <SheetsSetupModal
        isOpen={sheetsModalOpen}
        onClose={() => setSheetsModalOpen(false)}
        status={sheetsStatus}
        onRefreshStatus={fetchSheetsStatus}
      />

      {/* Verified CV Viewer / Print Modal */}
      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
