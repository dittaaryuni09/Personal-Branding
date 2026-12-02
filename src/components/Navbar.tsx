import React, { useState, useEffect } from 'react';
import { Menu, X, SlidersHorizontal, Globe, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  name: string;
  lang: Language;
  onToggleLang: () => void;
  onOpenEditor: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  name,
  lang,
  onToggleLang,
  onOpenEditor,
  onOpenResume,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#tentang', label: lang === 'id' ? 'Tentang' : 'About' },
    { href: '#keahlian', label: lang === 'id' ? 'Keahlian' : 'Expertise' },
    { href: '#karya', label: lang === 'id' ? 'Karya Terpilih' : 'Selected Work' },
    { href: '#perjalanan', label: lang === 'id' ? 'Perjalanan' : 'Journey' },
    { href: '#testimoni', label: lang === 'id' ? 'Testimoni' : 'Endorsements' },
    { href: '#kontak', label: lang === 'id' ? 'Kontak' : 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#090b0e]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white hover:text-amber-400 transition-colors whitespace-nowrap"
        >
          {name}
        </a>

        {/* Zone 2: 4-6 clean text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-amber-400 hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <button
            onClick={onToggleLang}
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap"
            title={lang === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian'}
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold uppercase tracking-wider">{lang}</span>
          </button>

          {/* Quick Resume Button */}
          <button
            onClick={onOpenResume}
            type="button"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{lang === 'id' ? 'CV & Profil' : 'Resume / vCard'}</span>
          </button>

          {/* Profile Editor Trigger */}
          <button
            onClick={onOpenEditor}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
            title={lang === 'id' ? 'Sesuaikan Data Diri Ditta' : 'Customize Profile Info'}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">{lang === 'id' ? 'Edit Profil' : 'Edit Info'}</span>
          </button>

          {/* Primary Action Button */}
          <a
            href="#kontak"
            className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-[#090b0e] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors shadow-sm whitespace-nowrap"
          >
            <span>{lang === 'id' ? 'Mulai Diskusi' : 'Get in Touch'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d1117] border-b border-white/10 px-6 py-5 shadow-2xl transition-all">
          <nav className="flex flex-col gap-4 text-base font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-400 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold text-zinc-200 bg-white/5 border border-white/10 rounded-lg"
              >
                {lang === 'id' ? 'Lihat Resume & vCard' : 'View Resume & vCard'}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold text-amber-400 bg-white/5 border border-amber-400/30 rounded-lg flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{lang === 'id' ? 'Sesuaikan Data Profil' : 'Customize Profile Data'}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
