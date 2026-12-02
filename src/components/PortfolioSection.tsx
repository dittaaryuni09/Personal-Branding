import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Project, Language } from '../types';
import { defaultProjects } from '../data/defaultProfile';

interface PortfolioSectionProps {
  lang: Language;
  onOpenProject: (project: Project) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  onOpenProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: lang === 'id' ? 'Semua Karya' : 'All Works' },
    { id: 'UI/UX & Product Design', label: 'UI/UX & Product' },
    { id: 'Brand Identity', label: 'Brand Identity' },
    { id: 'Creative Direction', label: 'Creative Direction' },
    { id: 'Digital Strategy', label: 'Digital Strategy' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? defaultProjects
      : defaultProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="karya" className="py-24 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              {lang === 'id' ? '03. Portofolio Terkurasi' : '03. Selected Works'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {lang === 'id' ? 'Karya Nyata & Dampak Komersial' : 'Tangible Proof & Commercial Outcomes'}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm">
              {lang === 'id'
                ? 'Studi kasus terpilih yang memperlihatkan bagaimana desain strategis memecahkan friksi operasional dan melipatgandakan valuasi merek.'
                : 'Curated case studies demonstrating how strategic design solves operational hurdles and expands brand equity.'}
            </p>
          </div>

          {/* Interactive Filter Tabs / Segmented Controls (allowed button controls) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-white/10 rounded-xl">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  type="button"
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-400 text-[#090b0e] font-semibold shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const role = lang === 'id' ? project.role : project.roleEn;
            const summary = lang === 'id' ? project.summary : project.summaryEn;
            const impact = lang === 'id' ? project.impact : project.impactEn;

            return (
              <div
                key={project.id}
                onClick={() => onOpenProject(project)}
                className="group cursor-pointer rounded-2xl bg-[#0f131a] border border-white/10 hover:border-amber-400/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg"
              >
                {/* Media Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Right Impact Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-amber-300">
                    {impact}
                  </div>

                  {/* Bottom Hover Affordance */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between opacity-90 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-zinc-300 font-medium">{project.client}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                      <span>{lang === 'id' ? 'Lihat Studi Kasus' : 'View Case Study'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-3">
                  {/* Clean unboxed metadata with dot separators */}
                  <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                    <span className="text-amber-400">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                    {summary}
                  </p>

                  {/* Discipline tags as quiet unboxed text */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 text-[11px] text-zinc-500">
                    {project.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {i < project.tags.length - 1 && <span aria-hidden="true">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
