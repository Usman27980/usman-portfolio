import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle2, Tag, Calendar, User } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner Image */}
        <div className="relative aspect-[16/9] w-full max-h-[380px] bg-zinc-900 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

          {/* Badge indicator */}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider font-mono-code text-indigo-400 font-medium">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-white mt-1">
                {project.title}
              </h3>
            </div>
            {project.isDemoConcept && (
              <span className="text-[11px] font-mono-code px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                Demo Concept Showcase
              </span>
            )}
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-zinc-900/60 border border-white/5 text-xs">
            <div>
              <span className="text-zinc-500 block font-mono-code mb-1">Role / Scope</span>
              <span className="text-zinc-200 font-medium flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-zinc-400" />
                {project.role}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 block font-mono-code mb-1">Timeline</span>
              <span className="text-zinc-200 font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                {project.year}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 block font-mono-code mb-1">Category</span>
              <span className="text-indigo-300 font-medium">{project.category}</span>
            </div>
            <div>
              <span className="text-zinc-500 block font-mono-code mb-1">Client Status</span>
              <span className="text-zinc-300 font-medium">Concept Portfolio Piece</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="text-sm uppercase tracking-wider text-zinc-400 font-mono-code">
              Project Overview
            </h4>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Core Features */}
          <div className="space-y-3">
            <h4 className="text-sm uppercase tracking-wider text-zinc-400 font-mono-code">
              Key Architecture & Design Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h4 className="text-sm uppercase tracking-wider text-zinc-400 font-mono-code">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-lg bg-zinc-900 text-xs font-mono-code text-zinc-300 border border-white/10 flex items-center gap-1.5"
                >
                  <Tag className="w-3 h-3 text-indigo-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-500">
              * This is an editable showcase concept. Real client files can be hot-swapped into this slot.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
