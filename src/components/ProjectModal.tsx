import React, { useEffect, useState } from 'react';
import { X, ArrowRight, Quote, CheckCircle, ExternalLink } from 'lucide-react';
import { Project, Language } from '../types';

interface ProjectModalProps {
  project: Project | null;
  lang: Language;
  onClose: () => void;
  onSelectForInquiry: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  onSelectForInquiry,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const summary = lang === 'id' ? project.summary : project.summaryEn;
  const challenge = lang === 'id' ? project.challenge : project.challengeEn;
  const solution = lang === 'id' ? project.solution : project.solutionEn;
  const results = lang === 'id' ? project.results : project.resultsEn;
  const role = lang === 'id' ? project.role : project.roleEn;
  const impact = lang === 'id' ? project.impact : project.impactEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#0d1117] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#090b0e]">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="text-amber-400 font-semibold">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Main Visual Frame */}
          <div className="relative rounded-xl overflow-hidden bg-zinc-950 border border-white/10 aspect-video group">
            {!imageFailed ? (
              <img
                src={project.imageUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-zinc-900 text-center space-y-2">
                <span className="font-display text-xl font-bold text-white">{project.title}</span>
                <span className="text-xs text-amber-400">{project.impact}</span>
              </div>
            )}
            <div className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs font-semibold text-amber-300">
              {impact}
            </div>
          </div>

          {/* Title & Key Role Summary */}
          <div className="space-y-3">
            <h2 id="case-study-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 border-b border-white/10 pb-4">
              <div>
                <span className="text-zinc-500">{lang === 'id' ? 'Klien: ' : 'Client: '}</span>
                <span className="text-zinc-200 font-medium">{project.client}</span>
              </div>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <div>
                <span className="text-zinc-500">{lang === 'id' ? 'Peran: ' : 'Role: '}</span>
                <span className="text-zinc-200 font-medium">{role}</span>
              </div>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <div>
                <span className="text-zinc-500">{lang === 'id' ? 'Tahun: ' : 'Timeline: '}</span>
                <span className="text-zinc-200 font-medium">{project.year}</span>
              </div>
            </div>
          </div>

          {/* Executive Overview */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {lang === 'id' ? 'Ikhtisar Proyek' : 'Executive Overview'}
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">{summary}</p>
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                {lang === 'id' ? 'Tantangan Bisnis' : 'The Challenge'}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{challenge}</p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                {lang === 'id' ? 'Solusi Strategis' : 'Strategic Solution'}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{solution}</p>
            </div>
          </div>

          {/* Tangible Measurable Results */}
          <div className="space-y-3 p-5 rounded-xl bg-amber-400/5 border border-amber-400/20">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              {lang === 'id' ? 'Dampak & Hasil Terukur' : 'Measurable Impact & Results'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {results.map((result, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Client Quote if available */}
          {project.clientQuote && (
            <div className="p-6 rounded-xl bg-[#141820] border border-white/10 relative">
              <Quote className="w-6 h-6 text-amber-400/30 mb-2" />
              <blockquote className="text-xs sm:text-sm text-zinc-300 italic mb-4 leading-relaxed">
                "{lang === 'id' ? project.clientQuote.quote : project.clientQuote.quoteEn}"
              </blockquote>
              <div className="text-xs">
                <p className="font-semibold text-white">{project.clientQuote.author}</p>
                <p className="text-[11px] text-zinc-400">{project.clientQuote.companyRole}</p>
              </div>
            </div>
          )}

          {/* Tags list (unboxed text separated by dots) */}
          <div className="flex items-center gap-2 text-xs text-zinc-500 pt-2 border-t border-white/10">
            <span className="font-medium text-zinc-400">{lang === 'id' ? 'Kategori: ' : 'Disciplines: '}</span>
            {project.tags.map((tag, idx) => (
              <React.Fragment key={tag}>
                <span>{tag}</span>
                {idx < project.tags.length - 1 && <span aria-hidden="true">·</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#090b0e]">
          <button
            onClick={onClose}
            type="button"
            className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            {lang === 'id' ? 'Tutup Pratinjau' : 'Close Preview'}
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectForInquiry(project.title);
            }}
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#090b0e] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
          >
            <span>{lang === 'id' ? 'Tertarik dengan Solusi Seperti Ini?' : 'Inquire for Similar Project'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
