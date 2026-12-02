import React from 'react';
import { ArrowUp, Linkedin, Instagram, Dribbble, Github, Twitter } from 'lucide-react';
import { Profile, Language } from '../types';

interface FooterProps {
  profile: Profile;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ profile, lang }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#tentang', label: lang === 'id' ? 'Tentang' : 'About' },
    { href: '#keahlian', label: lang === 'id' ? 'Keahlian' : 'Services' },
    { href: '#karya', label: lang === 'id' ? 'Portofolio' : 'Work' },
    { href: '#perjalanan', label: lang === 'id' ? 'Perjalanan' : 'Journey' },
    { href: '#testimoni', label: lang === 'id' ? 'Testimoni' : 'Testimonials' },
    { href: '#kontak', label: lang === 'id' ? 'Kontak' : 'Contact' },
  ];

  return (
    <footer className="py-12 border-t border-white/10 bg-[#07090c] text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand and Brief Statement */}
          <div className="space-y-1 text-center md:text-left">
            <a
              href="#"
              className="font-display text-lg font-bold text-white hover:text-amber-400 transition-colors"
            >
              {profile.name}
            </a>
            <p className="text-[11px] text-zinc-500">
              {lang === 'id' ? profile.role : profile.roleEn} · Jakarta, Indonesia
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <a
                href={profile.socialLinks.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.socialLinks.instagram || 'https://instagram.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={profile.socialLinks.dribbble || 'https://dribbble.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Dribbble"
              >
                <Dribbble className="w-4 h-4" />
              </a>
              <a
                href={profile.socialLinks.github || 'https://github.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.socialLinks.twitter || 'https://x.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              type="button"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Baseline */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>
            {lang === 'id'
              ? 'Dirancang & diarsiteki dengan presisi tipografi editorial.'
              : 'Engineered with editorial typographic rigor.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
