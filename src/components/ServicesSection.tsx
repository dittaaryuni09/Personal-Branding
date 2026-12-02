import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { defaultServices } from '../data/defaultProfile';
import { Language } from '../types';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectService,
}) => {
  return (
    <section id="keahlian" className="py-24 border-t border-white/10 relative bg-[#0a0d12]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              {lang === 'id' ? '02. Layanan & Kapabilitas' : '02. Services & Offerings'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              {lang === 'id'
                ? 'Solusi Holistik dari Cetak Biru Merek hingga Produk Siap Rilis'
                : 'End-to-End Execution: From Brand Blueprint to Live Production'}
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-sm">
            {lang === 'id'
              ? 'Tiap penugasan disesuaikan khusus untuk kebutuhan pertumbuhan bisnis Anda, dengan target deliverable yang jelas dan terukur.'
              : 'Every engagement is tailored to your commercial growth stage, backed by transparent deliverables and defined outcomes.'}
          </p>
        </div>

        {/* 4 Editorial Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {defaultServices.map((service) => {
            const title = lang === 'id' ? service.title : service.titleEn;
            const summary = lang === 'id' ? service.summary : service.summaryEn;
            const deliverables = lang === 'id' ? service.deliverables : service.deliverablesEn;
            const keyMetric = lang === 'id' ? service.keyMetric : service.keyMetricEn;

            return (
              <div
                key={service.number}
                className="p-8 rounded-2xl bg-[#10141b] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between group space-y-6"
              >
                <div className="space-y-4">
                  {/* Card Header: Editorial Number and Key Metric Indicator */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-mono text-xs font-semibold text-amber-400 tracking-wider">
                      {service.number}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-400">
                      {keyMetric}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {summary}
                  </p>

                  {/* Deliverables List */}
                  <div className="pt-2 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      {lang === 'id' ? 'Cakupan Output:' : 'Core Deliverables:'}
                    </p>
                    <ul className="space-y-1.5">
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-zinc-400">
                          <Check className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Trigger Action */}
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => onSelectService(title)}
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>{lang === 'id' ? 'Diskusikan Kebutuhan Ini' : 'Inquire for this Scope'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
