import React, { useState, useEffect } from 'react';
import { initialProfile } from './data/defaultProfile';
import { Profile, Language, Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { JourneySection } from './components/JourneySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { Footer } from './components/Footer';
import { SlidersHorizontal } from 'lucide-react';

const STORAGE_KEY = 'ditta_aryuni_personal_profile_v1';

export default function App() {
  const [profile, setProfile] = useState<Profile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const merged = { ...initialProfile, ...parsed };
          if (typeof merged.avatarUrl === 'string' && merged.avatarUrl.startsWith('/src/assets/')) {
            merged.avatarUrl = initialProfile.avatarUrl;
          }
          return merged;
        }
      }
    } catch {
      // fallback to initial
    }
    return initialProfile;
  });

  const [lang, setLang] = useState<Language>('id');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('');

  // Persist profile updates
  const handleSaveProfile = (updated: Profile) => {
    setProfile(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const handleSelectServiceForInquiry = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    const contactElem = document.getElementById('kontak');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectForInquiry = (projectTitle: string) => {
    setPrefilledService(`Studi Kasus: ${projectTitle}`);
    const contactElem = document.getElementById('kontak');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0e] text-zinc-100 flex flex-col font-sans-body selection:bg-amber-400 selection:text-[#090b0e]">
      {/* Top Bar Contract Navigation */}
      <Navbar
        name={profile.name}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenEditor={() => setEditorOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          profile={profile}
          lang={lang}
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => {
            const el = document.getElementById('kontak');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 01. Philosophy & Approach */}
        <AboutSection profile={profile} lang={lang} />

        {/* 02. Services & Offerings */}
        <ServicesSection
          lang={lang}
          onSelectService={handleSelectServiceForInquiry}
        />

        {/* 03. Selected Works / Portfolio */}
        <PortfolioSection
          lang={lang}
          onOpenProject={(proj) => setSelectedProject(proj)}
        />

        {/* 04. Career Journey & Education */}
        <JourneySection
          lang={lang}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* 05. Client Testimonials & Social Proof */}
        <TestimonialsSection lang={lang} />

        {/* 06. Interactive Contact & Inquiry */}
        <ContactSection
          profile={profile}
          lang={lang}
          prefillSubject={prefilledService}
        />
      </main>

      {/* Footer */}
      <Footer profile={profile} lang={lang} />

      {/* Floating Action Button for Profile Customization */}
      <div className="fixed bottom-5 right-5 z-30">
        <button
          onClick={() => setEditorOpen(true)}
          type="button"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#12161d]/95 hover:bg-zinc-800 text-amber-400 hover:text-amber-300 border border-amber-400/30 shadow-xl shadow-black/50 text-xs font-semibold backdrop-blur-md transition-all group"
          title={lang === 'id' ? 'Sesuaikan Data Diri Ditta' : 'Customize Profile'}
        >
          <SlidersHorizontal className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          <span className="hidden sm:inline">
            {lang === 'id' ? 'Edit Profil' : 'Edit Profile'}
          </span>
        </button>
      </div>

      {/* Case Study Modal Lightbox */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectForInquiry={handleSelectProjectForInquiry}
      />

      {/* Executive Resume / CV Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
        lang={lang}
      />

      {/* Live Profile Editor Modal */}
      <ProfileEditorModal
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        lang={lang}
      />
    </div>
  );
}
