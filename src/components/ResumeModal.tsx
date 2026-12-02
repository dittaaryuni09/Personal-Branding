import React, { useEffect } from 'react';
import { X, Download, Printer, Mail, Phone, MapPin, Globe, Check, Briefcase, GraduationCap } from 'lucide-react';
import { Profile, Language } from '../types';
import { defaultExperiences, defaultEducations } from '../data/defaultProfile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  lang: Language;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
  lang,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Generate vCard file for mobile & desktop contact import
  const handleDownloadVCard = () => {
    const nameParts = profile.name.split(' ');
    const firstName = nameParts[0] || 'Ditta';
    const lastName = nameParts.slice(1).join(' ') || 'Aryuni';
    
    const vCardData = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${lastName};${firstName};;;`,
      `FN:${profile.name}`,
      `TITLE:${profile.role}`,
      `EMAIL;TYPE=INTERNET,PREF:${profile.email}`,
      `TEL;TYPE=CELL:${profile.phone}`,
      `ADR;TYPE=WORK:;;Jakarta;;;Indonesia`,
      `NOTE:${profile.tagline}`,
      `URL:https://dittaaryuni.com`,
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${profile.name.replace(/\s+/g, '_')}_Contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const roleText = lang === 'id' ? profile.role : profile.roleEn;
  const bioText = lang === 'id' ? profile.bio : profile.bioEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#0f131a] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-6 text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#090b0e]">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white text-base">Curriculum Vitae</span>
            <span className="text-zinc-500">·</span>
            <span className="text-xs text-amber-400 font-mono">2026 Executive Edition</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadVCard}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#090b0e] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors"
              title="Simpan kontak langsung ke smartphone / address book"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Simpan vCard (.vcf)' : 'Save vCard (.vcf)'}</span>
            </button>

            <button
              onClick={handlePrint}
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Cetak / PDF' : 'Print / PDF'}</span>
            </button>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors ml-1"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[82vh] overflow-y-auto bg-[#0d1117]">
          {/* Header Zone */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-1">
              <h1 id="resume-title" className="font-display text-3xl font-bold text-white tracking-tight">
                {profile.name}
              </h1>
              <p className="font-editorial text-xl text-amber-300 italic">
                {roleText}
              </p>
              <p className="text-xs text-zinc-400 max-w-xl pt-1">
                {bioText}
              </p>
            </div>

            {/* Direct Contact Metadata */}
            <div className="text-xs text-zinc-400 space-y-1.5 shrink-0 bg-white/[0.02] p-3 rounded-lg border border-white/10">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-zinc-200">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Core Competencies Matrix */}
          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {lang === 'id' ? 'Keahlian & Keunggulan Utama' : 'Core Competencies & Domain Expertise'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-zinc-300">
              {profile.skills.map((skill) => (
                <div key={skill} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Positions */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 border-b border-white/10 pb-2">
              <Briefcase className="w-4 h-4" />
              <span>{lang === 'id' ? 'Pengalaman Kerja' : 'Professional Experience'}</span>
            </div>

            <div className="space-y-6">
              {defaultExperiences.map((exp) => {
                const role = lang === 'id' ? exp.role : exp.roleEn;
                const desc = lang === 'id' ? exp.description : exp.descriptionEn;
                const highlights = lang === 'id' ? exp.highlights : exp.highlightsEn;

                return (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="font-semibold text-white text-sm">
                        {role} · <span className="text-amber-300/90">{exp.company}</span>
                      </h3>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
                    <ul className="space-y-1 pt-1">
                      {highlights.map((h, i) => (
                        <li key={i} className="text-[11px] text-zinc-400 flex items-start gap-1.5">
                          <span className="text-amber-400">›</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 border-b border-white/10 pb-2">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'id' ? 'Pendidikan & Kredensial' : 'Education & Credentials'}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {defaultEducations.map((edu) => {
                const degree = lang === 'id' ? edu.degree : edu.degreeEn;
                const honors = lang === 'id' ? edu.honors : edu.honorsEn;

                return (
                  <div key={edu.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{edu.institution}</span>
                      <span className="font-mono text-[11px] text-amber-400">{edu.period}</span>
                    </div>
                    <p className="text-xs text-zinc-300">{degree}</p>
                    <p className="text-[11px] text-zinc-500 pt-1">{honors}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
