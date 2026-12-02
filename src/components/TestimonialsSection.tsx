import React, { useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { defaultTestimonials } from '../data/defaultProfile';
import { Language } from '../types';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const handleAvatarError = (id: string) => {
    setFailedAvatars((prev) => ({ ...prev, [id]: true }));
  };

  const partnerLogos = [
    'AURA CAPITAL',
    'SOMA ATELIER',
    'KINE COLLECTIVE',
    'NUSA MOBILITY',
    'MERIDIAN LABS',
    'ARCHI TROPIC',
  ];

  return (
    <section id="testimoni" className="py-24 border-t border-white/10 relative bg-[#0a0d12]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
            {lang === 'id' ? '05. Pengakuan & Reputasi' : '05. Executive Endorsements'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            {lang === 'id'
              ? 'Dipersamai oleh Para Pemimpin Bisnis & Kreator Visioner'
              : 'Endorsed by Venture Founders & Strategic Operators'}
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {lang === 'id'
              ? 'Ukuran keberhasilan terbaik bukan sekadar pujian verbal, melainkan hasil nyata dari kolaborasi strategis yang terus berlanjut.'
              : 'True validation lies not in generic flattery, but in tangible compound growth achieved through decisive strategic partnership.'}
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {defaultTestimonials.map((t) => {
            const content = lang === 'id' ? t.content : t.contentEn;
            const metric = lang === 'id' ? t.metric : t.metricEn;

            return (
              <div
                key={t.id}
                className="p-7 rounded-2xl bg-[#10141b] border border-white/10 flex flex-col justify-between space-y-6 shadow-md"
              >
                <div className="space-y-4">
                  {/* Top Metric & Quote Glyph */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      {metric}
                    </span>
                    <Quote className="w-5 h-5 text-amber-400/40" />
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                    "{content}"
                  </blockquote>
                </div>

                {/* Author Details with Portrait */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-zinc-800 border border-white/15 shrink-0 flex items-center justify-center">
                    {!failedAvatars[t.id] ? (
                      <img
                        src={t.avatarUrl}
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        onError={() => handleAvatarError(t.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-display font-bold text-xs text-amber-400">
                        {t.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    <p className="font-semibold text-sm text-white truncate">{t.name}</p>
                    <p className="text-[11px] text-zinc-400 truncate">{t.role}</p>
                    <p className="text-[11px] text-amber-400/90 font-medium truncate">{t.company}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimalist Marquee / Trust Partner Bar */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-center text-xs uppercase tracking-widest text-zinc-500 mb-6 font-semibold">
            {lang === 'id' ? 'Entitas & Kolaborator Terpilih' : 'Trusted by Forward-Thinking Brands'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-60">
            {partnerLogos.map((partner) => (
              <span
                key={partner}
                className="font-display text-sm sm:text-base font-bold tracking-widest text-zinc-400 hover:text-white transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
