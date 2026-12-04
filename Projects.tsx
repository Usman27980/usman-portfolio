import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ArrowUpRight, Sparkles, Eye, Info } from 'lucide-react';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    'All Projects',
    'Web Development',
    'Graphic Design',
    'Branding',
    'E-commerce'
  ];

  const filteredProjects = selectedCategory === 'All Projects'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>07</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              PROJECT PORTFOLIO
            </h2>
            <p className="mt-2 text-xs text-amber-400/90 font-mono-code flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>Clearly labeled concept/demo projects ready to be replaced with your actual client works</span>
            </p>
          </div>

          {/* Category Tabs (Segmented control button elements as per anti-slop guidelines) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-900 border border-white/10 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group rounded-3xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-white/10 hover:border-white/25 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Visual Preview Container */}
                <div 
                  className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 cursor-pointer"
                  onClick={() => setActiveProject(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[11px] font-mono-code px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-mono-code px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Demo Concept
                    </span>
                  </div>

                  {/* Center hover indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md text-xs font-semibold text-white border border-white/20 flex items-center gap-2 shadow-2xl">
                      <Eye className="w-3.5 h-3.5 text-indigo-400" />
                      <span>View Case Study</span>
                    </div>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 
                      onClick={() => setActiveProject(project)}
                      className="text-2xl font-display font-bold text-white group-hover:text-indigo-200 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>
                    <button
                      onClick={() => setActiveProject(project)}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors shrink-0 cursor-pointer"
                      title="Open Project Details"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Unboxed Tech Tags with clean separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 font-mono-code">
                    {project.tags.map((tag, tIdx) => (
                      <React.Fragment key={tIdx}>
                        <span className="text-zinc-400">{tag}</span>
                        {tIdx < project.tags.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-7 py-4 border-t border-white/5 bg-zinc-950/40 flex items-center justify-between text-xs">
                <span className="text-zinc-500 font-mono-code">Year: {project.year}</span>
                <button
                  onClick={() => setActiveProject(project)}
                  className="font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Explore Architecture</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/30 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Have a live project to showcase?</p>
              <p className="text-xs text-zinc-400">All portfolio cards are modular and ready to connect to your real live repositories and deployed domains.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10 transition-colors whitespace-nowrap"
          >
            Commission a New Project
          </a>
        </div>

      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
