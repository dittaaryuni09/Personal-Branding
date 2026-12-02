import React from 'react';
import { Briefcase, GraduationCap, ArrowUpRight, Award, FileText } from 'lucide-react';
import { defaultExperiences, defaultEducations } from '../data/defaultProfile';
import { Language } from '../types';

interface JourneySectionProps {
  lang: Language;
  onOpenResume: () => void;
}

export const JourneySection: React.FC<JourneySectionProps> = ({
  lang,
  onOpenResume,
}) => {
  return (
    <section id="perjalanan" className="py-24 border-t border-white/10 relative bg-[#090b0e]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              {lang === 'id' ? '04. Rekam Jejak & Pengalaman' : '04. Career Milestones'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              {lang === 'id'
                ? 'Hampir Satu Dekade Mengasah Kepemimpinan Desain'
                : 'Nearly a Decade of Refining Design Leadership'}
            </h2>
          </div>

          <button
            onClick={onOpenResume}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap self-start md:self-end"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'id' ? 'Buka Format CV Lengkap' : 'Open Complete Resume'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Professional Experiences (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 pb-2 border-b border-white/10">
              <Briefcase className="w-4 h-4 text-amber-400" />
              <span>{lang === 'id' ? 'Pengalaman Profesional' : 'Professional Positions'}</span>
            </div>

            <div className="space-y-8 relative before:content-[''] before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-[1px] before:bg-white/10">
              {defaultExperiences.map((exp) => {
                const role = lang === 'id' ? exp.role : exp.roleEn;
                const desc = lang === 'id' ? exp.description : exp.descriptionEn;
                const highlights = lang === 'id' ? exp.highlights : exp.highlightsEn;

                return (
                  <div key={exp.id} className="relative pl-8 space-y-2 group">
                    {/* Timeline Node Indicator */}
                    <div className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full bg-[#090b0e] border-2 border-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                        {role}
                      </h3>
                      <span className="font-mono text-xs text-amber-400/90 font-medium tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium">
                      <span className="text-zinc-200">{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                      {desc}
                    </p>

                    <ul className="pt-2 space-y-1">
                      {highlights.map((h, i) => (
                        <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                          <span className="text-amber-400 select-none">›</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Education & Certifications (4 Cols) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 pb-2 border-b border-white/10">
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span>{lang === 'id' ? 'Pendidikan & Lisensi' : 'Education & Credentials'}</span>
            </div>

            <div className="space-y-6">
              {defaultEducations.map((edu) => {
                const degree = lang === 'id' ? edu.degree : edu.degreeEn;
                const honors = lang === 'id' ? edu.honors : edu.honorsEn;

                return (
                  <div
                    key={edu.id}
                    className="p-5 rounded-xl bg-[#10141b] border border-white/10 space-y-2"
                  >
                    <span className="font-mono text-[11px] text-amber-400 font-medium">
                      {edu.period}
                    </span>
                    <h4 className="font-semibold text-white text-sm">{degree}</h4>
                    <p className="text-xs text-zinc-300 font-medium">{edu.institution}</p>
                    <p className="text-[11px] text-zinc-400 leading-snug pt-1 border-t border-white/5">
                      {honors}
                    </p>
                  </div>
                );
              })}

              <div className="p-5 rounded-xl bg-amber-400/5 border border-amber-400/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                  <Award className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Penghargaan Terkini' : 'Recent Accolades'}</span>
                </div>
                <p className="text-xs text-zinc-300">
                  {lang === 'id'
                    ? 'Gold Award Editorial Publication — Asian Design Circuit (2024)'
                    : 'Gold Award for Editorial Publication — Asian Design Circuit (2024)'}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === 'id'
                    ? 'Top 10 Product Design Innovators — Indonesia Design Forum (2023)'
                    : 'Top 10 Product Design Innovators — Indonesia Design Forum (2023)'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
