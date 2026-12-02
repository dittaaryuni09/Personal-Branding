import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, MessageSquare, Clock, ArrowUpRight } from 'lucide-react';
import { Profile, Language } from '../types';

interface ContactSectionProps {
  profile: Profile;
  lang: Language;
  prefillSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  lang,
  prefillSubject,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: prefillSubject || 'UI/UX & Digital Product Design',
    budget: 'Rp 25M - 50M',
    timeline: '1-2 Bulan',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const servicesList = [
    'Brand Strategy & Positioning',
    'UI/UX & Digital Product Design',
    'Creative & Art Direction',
    'Executive Advisory & Workshop',
  ];

  const budgetTiers = [
    lang === 'id' ? 'Di bawah Rp 25 Juta' : 'Under $2,500',
    lang === 'id' ? 'Rp 25M - 50M' : '$2,500 - $5,000',
    lang === 'id' ? 'Rp 50M - 100M' : '$5,000 - $10,000',
    lang === 'id' ? '> Rp 100 Juta (Enterprise)' : '> $10,000 (Enterprise)',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending inquiry
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 750);
  };

  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const waGreeting = encodeURIComponent(
    `Halo Ditta, saya tertarik berdiskusi mengenai proyek kolaborasi strategis dengan Anda.`
  );
  const waUrl = `https://wa.me/${cleanPhone}?text=${waGreeting}`;

  return (
    <section id="kontak" className="py-24 border-t border-white/10 relative bg-[#090b0e]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Philosophy & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                {lang === 'id' ? '06. Memulai Kolaborasi' : '06. Initiate Collaboration'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                {lang === 'id'
                  ? 'Siap Membangun Reputasi Merek yang Lebih Kuat?'
                  : 'Ready to Build an Unassailable Brand Moat?'}
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {lang === 'id'
                  ? 'Apakah Anda seorang founder yang bersiap meluncurkan produk perdana, atau eksekutif yang memimpin restrukturisasi digital, pintu diskusi selalu terbuka.'
                  : 'Whether you are a founder preparing for a flagship product debut or an executive navigating brand evolution, let us engineer your strategic trajectory.'}
              </p>
            </div>

            {/* Direct Channels Box */}
            <div className="p-6 rounded-2xl bg-[#10141b] border border-white/10 space-y-5">
              <div className="space-y-4">
                {/* Email with copy button */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-lg bg-amber-400/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[11px] text-zinc-500 font-medium">{lang === 'id' ? 'Surel Resmi' : 'Direct Email'}</p>
                      <p className="text-xs sm:text-sm font-semibold text-white truncate">{profile.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                    title="Salin alamat email"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* WhatsApp Quick Link */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[11px] text-zinc-500 font-medium">WhatsApp Direct</p>
                      <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        {profile.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* Office Location & Working Time */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-zinc-400">
                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-zinc-300 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] text-zinc-500">{lang === 'id' ? 'Zona Waktu & Ketersediaan' : 'Timezone & Availability'}</p>
                    <p className="text-zinc-200 font-medium">{profile.location} · 09:00 - 18:00 WIB</p>
                    <p className="text-[11px] text-zinc-500">{lang === 'id' ? 'Respon rata-rata dalam 12-24 jam' : 'Average response within 12-24 hours'}</p>
                  </div>
                </div>
              </div>

              {/* Toast Feedback upon email copy */}
              {copiedEmail && (
                <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs text-center font-medium animate-fadeIn">
                  {lang === 'id' ? 'Alamat surel disalin ke clipboard!' : 'Email address copied to clipboard!'}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Proposal & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#10141b] border border-white/10 shadow-2xl">
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {lang === 'id' ? 'Pesan Anda Telah Diterima' : 'Inquiry Successfully Received'}
                  </h3>
                  <p className="text-zinc-400 text-sm max-w-md">
                    {lang === 'id'
                      ? `Terima kasih atas minat Anda, ${formData.name}. Ditta akan meninjau kebutuhan proyek ini dan segera menghubungi Anda via ${formData.email}.`
                      : `Thank you for reaching out, ${formData.name}. Ditta will review your project requirements and follow up promptly via ${formData.email}.`}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        service: 'UI/UX & Digital Product Design',
                        budget: 'Rp 25M - 50M',
                        timeline: '1-2 Bulan',
                        message: '',
                      });
                    }}
                    type="button"
                    className="mt-4 px-5 py-2 text-xs font-semibold text-zinc-300 hover:text-white bg-white/5 border border-white/10 rounded-lg"
                  >
                    {lang === 'id' ? 'Kirim Pesan Lain' : 'Submit Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-1">
                      {lang === 'id' ? 'Formulir Penjajakan Proyek' : 'Project Consultation Inquiry'}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {lang === 'id'
                        ? 'Isi ringkasan kebutuhan di bawah ini untuk konsultasi awal terarah.'
                        : 'Provide brief project details below for a focused introductory consultation.'}
                    </p>
                  </div>

                  {/* Service Scope Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      {lang === 'id' ? 'Kebutuhan Utama' : 'Primary Scope'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {servicesList.map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => setFormData({ ...formData, service: srv })}
                          className={`p-3 rounded-lg text-left text-xs font-medium border transition-all ${
                            formData.service === srv
                              ? 'bg-amber-400/10 border-amber-400 text-amber-300'
                              : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/20'
                          }`}
                        >
                          {srv}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        {lang === 'id' ? 'Nama Lengkap' : 'Full Name'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="contoh: Sarah Wijaya"
                        className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        {lang === 'id' ? 'Alamat Surel' : 'Work Email'} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@perusahaan.com"
                        className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {/* Phone and Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        {lang === 'id' ? 'Nomor WhatsApp / Telepon' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+62 812..."
                        className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        {lang === 'id' ? 'Estimasi Anggaran' : 'Budget Bracket'}
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-amber-400"
                      >
                        {budgetTiers.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message Detail */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-zinc-300">
                      {lang === 'id' ? 'Ringkasan Tantangan / Visi Proyek' : 'Brief Overview of the Project'} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        lang === 'id'
                          ? 'Ceritakan tentang produk Anda, target audiens, dan tujuan strategis yang ingin dicapai...'
                          : 'Describe your product, target audience, timeline, and strategic goals...'
                      }
                      className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 text-sm font-semibold text-[#090b0e] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-[#090b0e] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{lang === 'id' ? 'Kirim Permintaan Konsultasi' : 'Submit Consultation Request'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
