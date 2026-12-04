import React, { useState } from 'react';
import { CONFIRMED_SKILLS, EDITABLE_TECHNOLOGIES } from '../data/portfolioData';
import { CheckCircle2, SlidersHorizontal, Plus, Sparkles, ShieldCheck } from 'lucide-react';

export const Skills: React.FC = () => {
  const [techList, setTechList] = useState(EDITABLE_TECHNOLOGIES);
  const [activeTab, setActiveTab] = useState<'all' | 'confirmed' | 'tech'>('all');
  const [newTechName, setNewTechName] = useState('');
  const [newTechCategory, setNewTechCategory] = useState('Frontend');
  const [showAddDrawer, setShowAddDrawer] = useState(false);

  const handleAddTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTechName.trim()) return;
    setTechList([
      ...techList,
      {
        name: newTechName.trim(),
        category: newTechCategory,
        level: 'Exploring / Practical'
      }
    ]);
    setNewTechName('');
    setShowAddDrawer(false);
  };

  return (
    <section id="skills" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 font-mono-code mb-3">
              <span>04</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span>Proficiencies & Stack</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              SKILLS & TECHNOLOGIES
            </h2>
          </div>

          {/* Interactive Filter Tabs (functional segmented control as per guidelines) */}
          <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-white/10 rounded-xl">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All Skills ({CONFIRMED_SKILLS.length + techList.length})
            </button>
            <button
              onClick={() => setActiveTab('confirmed')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === 'confirmed'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Verified CV ({CONFIRMED_SKILLS.length})
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === 'tech'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Editable Stack ({techList.length})
            </button>
          </div>
        </div>

        {/* Section 1: Confirmed Skills from CV */}
        {(activeTab === 'all' || activeTab === 'confirmed') && (
          <div className="mb-14">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold font-mono-code">
                  Confirmed Skills (From Verified CV)
                </h3>
              </div>
              <span className="text-xs text-emerald-400/90 font-mono-code">
                Authentic & Verified
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CONFIRMED_SKILLS.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-zinc-900/50 border border-white/10 hover:border-emerald-500/30 transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-zinc-500 font-mono-code">
                      {skill.category}
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <h4 className="text-base font-semibold text-white font-display mb-1 group-hover:text-emerald-300 transition-colors">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Editable Technologies Area */}
        {(activeTab === 'all' || activeTab === 'tech') && (
          <div className="p-8 rounded-2xl bg-zinc-950/70 border border-white/10 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-white/10 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm uppercase tracking-wider text-zinc-300 font-semibold font-mono-code">
                    Technologies & Tools (Editable Stack)
                  </h3>
                </div>
                <p className="text-xs text-zinc-400">
                  Clearly distinguished from verified CV skills. Update or expand this technology area as your stack evolves.
                </p>
              </div>

              <button
                onClick={() => setShowAddDrawer(!showAddDrawer)}
                className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-medium transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{showAddDrawer ? 'Close Editor' : 'Add Tech Tag'}</span>
              </button>
            </div>

            {/* Quick Add Form Drawer */}
            {showAddDrawer && (
              <form onSubmit={handleAddTech} className="mb-8 p-4 rounded-xl bg-zinc-900 border border-white/10 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Technology name (e.g. Supabase, Docker, Vue)"
                  value={newTechName}
                  onChange={(e) => setNewTechName(e.target.value)}
                  className="flex-1 min-w-[200px] bg-zinc-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                />
                <select
                  value={newTechCategory}
                  onChange={(e) => setNewTechCategory(e.target.value)}
                  className="bg-zinc-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="CMS">CMS</option>
                  <option value="Design Tool">Design Tool</option>
                  <option value="Workflow">Workflow</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                >
                  Save Tag
                </button>
              </form>
            )}

            {/* Technology Tags Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {techList.map((tech, tIdx) => (
                <div
                  key={tIdx}
                  className="p-3.5 rounded-xl bg-zinc-900/60 border border-white/5 hover:border-indigo-500/40 hover:bg-zinc-800/80 transition-all duration-200 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-zinc-500 font-mono-code">{tech.category}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 opacity-60 group-hover:opacity-100" />
                    </div>
                    <p className="text-sm font-semibold text-white font-display group-hover:text-indigo-200 transition-colors">
                      {tech.name}
                    </p>
                  </div>
                  <p className="mt-2 text-[10px] text-zinc-500 font-mono-code">
                    {tech.level}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
              <span className="font-mono-code">Total Stack: {techList.length} items</span>
              <span className="flex items-center gap-1.5 text-indigo-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready for Next.js & modern full-stack workflows</span>
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
