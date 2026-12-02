import React from 'react';
import { Target, Layers, Compass, Zap, Quote } from 'lucide-react';
import { Profile, Language } from '../types';

interface AboutSectionProps {
  profile: Profile;
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, lang }) => {
  const pillars = [
    {
      icon: Target,
      title: lang === 'id' ? 'Strategi Berbasis Nilai Bisnis' : 'Commercially Grounded Strategy',
      desc:
        lang === 'id'
          ? 'Setiap keputusan visual dan hierarki tata letak berakar pada tujuan bisnis terukur: meningkatkan konversi, retensi pelanggan, dan diferensiasi pasar.'
          : 'Every visual decision and layout hierarchy is grounded in quantifiable commercial objectives: lifting conversions, retention, and market distinction.',
    },
    {
      icon: Layers,
      title: lang === 'id' ? 'Arsitektur Desain Terpadu' : 'Unified Design Architecture',
      desc:
        lang === 'id'
          ? 'Membangun jembatan tanpa celah antara pedoman merek tingkat tinggi dan sistem token antarmuka produk digital siap produksi bagi tim engineer.'
          : 'Bridging the gap between high-level brand ethos and production-ready digital component tokens for software engineering squads.',
    },
    {
      icon: Compass,
      title: lang === 'id' ? 'Kepekaan Kultural & Tipografi' : 'Cultural & Typographic Rigor',
      desc:
        lang === 'id'
          ? 'Menguasai ritme spasial editorial, kurasi tipografi berkarakter kuat, dan kepekaan visual yang menempatkan merek Anda sejajar dengan standar global.'
          : 'Mastering spatial editorial pacing, distinctive type curation, and cultural resonance that elevates your venture to global benchmark tiers.',
    },
    {
      icon: Zap,
      title: lang === 'id' ? 'Eksekusi Gesit & Kolaboratif' : 'Agile Executive Partnership',
      desc:
        lang === 'id'
          ? 'Bekerja langsung dengan founder dan jajaran direksi tanpa birokrasi berbelit, memastikan keputusan strategis dieksekusi dengan kecepatan tinggi.'
          : 'Collaborating directly with founders and C-suites without bureaucratic agency bloat, guaranteeing decisive and rapid rollout.',
    },
  ];

  return (
    <section id="tentang" className="py-24 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
            {lang === 'id' ? '01. Filosofi & Pendekatan' : '01. Philosophy & Approach'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            {lang === 'id'
              ? 'Menghubungkan Gagasan Besar dengan Pengalaman yang Tak Terlupakan'
              : 'Translating Visionary Ambition into Memorable Product Realities'}
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {lang === 'id'
              ? 'Di era di mana pasar dibanjiri oleh produk seragam dan template generik, personal branding serta identitas digital adalah pembeda paling berharga yang Anda miliki.'
              : 'In an era saturated by algorithmic conformity and identical software shells, your personal brand identity is your ultimate competitive moat.'}
          </p>
        </div>

        {/* 2-Column Philosophy & Quote Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-7 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              {lang === 'id'
                ? 'Saya memulai karier dengan keyakinan bahwa desain adalah bahasa paling jujur dari sebuah reputasi. Pengalaman selama hampir satu dekade mendampingi berbagai venture di Indonesia dan regional Asia Tenggara membuktikan satu hal: pengguna tidak hanya membeli fungsi, mereka memilih entitas yang mereka percayai.'
                : 'I started my practice rooted in the conviction that design is the most honest vocabulary of reputation. Nearly a decade guiding high-velocity ventures across Southeast Asia has reinforced a singular truth: users do not merely buy features; they align with voices they intuitively trust.'}
            </p>
            <p>
              {lang === 'id'
                ? 'Pendekatan saya menggabungkan riset pengguna yang tajam, arsitektur informasi terstruktur, dan sensibilitas artistik modern. Tidak ada ornamen kosong; setiap garis, pilihan jenis huruf, dan interaksi dirancang dengan intensi jelas.'
                : 'My methodology synthesizes rigorous user empathy, structural information hierarchy, and modern artistic restraint. No cosmetic fluff; every glyph, hairline divider, and interactive affordance is engineered with decisive intent.'}
            </p>

            {/* Skills unboxed typographic display */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-zinc-400 font-semibold mb-3">
                {lang === 'id' ? 'Spesialisasi Kunci:' : 'Core Competencies:'}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-300">
                {profile.skills.map((skill, index) => (
                  <React.Fragment key={skill}>
                    <span className="text-zinc-200 hover:text-amber-300 transition-colors">
                      {skill}
                    </span>
                    {index < profile.skills.length - 1 && (
                      <span className="text-zinc-600 select-none" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Pull Quote Card */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-gradient-to-br from-[#12161d] to-[#090b0e] border border-white/10 relative shadow-xl">
            <Quote className="w-8 h-8 text-amber-400/40 mb-4" />
            <blockquote className="font-editorial text-2xl text-amber-200/95 italic leading-snug mb-6">
              {lang === 'id' ? `"${profile.philosophy}"` : `"${profile.philosophyEn}"`}
            </blockquote>
            <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-zinc-400">
              <div>
                <p className="font-semibold text-white">{profile.name}</p>
                <p>{lang === 'id' ? profile.role : profile.roleEn}</p>
              </div>
              <span className="text-zinc-500 font-mono text-[11px]">Jakarta · 2026</span>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 transition-colors space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white text-base tracking-tight">{pillar.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
