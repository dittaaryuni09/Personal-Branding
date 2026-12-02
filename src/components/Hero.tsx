import React, { useState } from 'react';
import { ArrowDownRight, Mail, Download, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Profile, Language } from '../types';

interface HeroProps {
  profile: Profile;
  lang: Language;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  lang,
  onOpenResume,
  onOpenContact,
}) => {
  const [imageError, setImageError] = useState(false);

  const roleText = lang === 'id' ? profile.role : profile.roleEn;
  const taglineText = lang === 'id' ? profile.tagline : profile.taglineEn;
  const bioText = lang === 'id' ? profile.bio : profile.bioEn;
  const availText = lang === 'id' ? profile.availability : profile.availabilityEn;
  const locationText = lang === 'id' ? profile.location : profile.locationEn;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Subtle architectural ambient background glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (Typographic Core) */}
          <div className="lg:col-span-7 flex flex-col space-y-7">
            {/* Availability Kicker (Unboxed with subtle status dot) */}
            <div className="flex items-center gap-2.5 text-xs text-zinc-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{availText}</span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span className="flex items-center gap-1 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                {locationText}
              </span>
            </div>

            {/* Main Name & Title Anchor */}
            <div className="space-y-3">
              <h1 className="font-display w-[678.656px] h-[124px] text-[51px] leading-[60px] font-bold tracking-tight text-white">
                {profile.name === 'Ditta Aryuni' ? 'Ditta Aryuni Irianty, S.Kom' : profile.name}
              </h1>
              <p className="font-editorial text-2xl sm:text-3xl text-amber-300 italic font-normal tracking-wide">
                {roleText}
              </p>
            </div>

            {/* Tagline & Core Statement */}
            <h2 className="text-xl sm:text-2xl font-medium text-zinc-200 leading-snug tracking-tight max-w-2xl text-balance">
              {taglineText}
            </h2>

            {/* Bio Prose */}
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              {bioText}
            </p>

            {/* CTAs Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#karya"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#090b0e] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors shadow-md"
              >
                <span>{lang === 'id' ? 'Eksplorasi Karya Terpilih' : 'Explore Selected Works'}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenContact}
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:text-white bg-zinc-800/90 hover:bg-zinc-700/90 border border-white/10 rounded-lg transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{lang === 'id' ? 'Mulai Konsultasi' : 'Schedule a Call'}</span>
              </button>

              <button
                onClick={onOpenResume}
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'id' ? 'Unduh CV / vCard' : 'Download CV / vCard'}</span>
              </button>
            </div>

            {/* Key Precision Metrics (Zero-Pill, Tabular Numbers) */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {profile.stats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-300">
                    {lang === 'id' ? stat.label : stat.labelEn}
                  </div>
                  <div className="text-[11px] text-zinc-500 leading-tight">
                    {lang === 'id' ? stat.context : stat.contextEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Hero Visual Anchor) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-xs sm:max-w-sm lg:max-w-[380px] lg:ml-auto">
              {/* Outer decorative framing border */}
              <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/15 shadow-2xl shadow-black/60 aspect-[4/5] group">
                {!imageError ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.name} — ${roleText}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-[center_15%] filter contrast-[1.03] group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                ) : (
                  /* Zero broken image fallback container */
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-zinc-800 to-zinc-950 text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400 font-display font-bold text-2xl">
                      DA
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-white">{profile.name}</h3>
                      <p className="text-xs text-zinc-400">{roleText}</p>
                    </div>
                  </div>
                )}

                {/* Subtle scrim overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Bottom Card Descriptor */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#090b0e]/80 backdrop-blur-md border border-white/10 text-xs text-zinc-300 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-semibold text-white tracking-wide">{profile.name}</p>
                    <p className="text-[11px] text-zinc-400">Independent Strategic Advisory</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-400 font-medium text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Active 2026</span>
                  </div>
                </div>
              </div>

              {/* Accompanying Floating Quote Box */}
              <div className="hidden sm:block absolute -bottom-6 -left-8 max-w-xs p-4 rounded-xl bg-[#12161d]/95 backdrop-blur-md border border-white/10 shadow-xl">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-300 italic leading-snug">
                    {lang === 'id' ? `"${profile.philosophy}"` : `"${profile.philosophyEn}"`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
