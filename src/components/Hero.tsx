import React, { useState } from 'react';
import { ArrowDownRight, ArrowDownLeft, MessageCircle } from 'lucide-react';
import {
  IMPACT_METRICS,
  Language,
  PROFILE_CONFIG,
  UI_COPY,
} from '../data/projects';
import { ParticlePortrait } from './ParticlePortrait';

interface HeroProps {
  lang: Language;
  customPortrait?: string;
}

export const Hero: React.FC<HeroProps> = ({ lang, customPortrait }) => {
  const [imgError, setImgError] = useState(false);
  const portraitSrc = customPortrait || PROFILE_CONFIG.portraitImage;
  const ArrowIcon = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-x-clip">
      {/* Subtle radial crimson atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 w-[680px] h-[680px] crimson-halo opacity-80"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            {/* Quiet unboxed availability kicker (zero-pill discipline) */}
            <div className="flex items-center gap-3 text-[13px] font-medium text-[#CBD5E1] mb-6">
              <span aria-hidden="true" className="w-6 h-[1px] bg-[#DC2626] shrink-0" />
              <span className="font-['Cairo',sans-serif]">{UI_COPY.hero.availability[lang]}</span>
            </div>

            <h1
              className="font-bold text-[#F8FAFC] leading-[1.06] tracking-[-0.03em] max-w-2xl"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
            >
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.68] text-[#94A3B8] max-w-[58ch]">
              {UI_COPY.hero.subline[lang]}
            </p>

            {/* Primary & Direct WhatsApp Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-[14px] font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring"
              >
                <span className="font-['Cairo',sans-serif]">{UI_COPY.hero.ctaPrimary[lang]}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 text-[14px] font-semibold text-[#F8FAFC] bg-[#141418] hover:bg-[#1C1C22] border border-white/[0.12] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring"
              >
                <MessageCircle className="w-4 h-4 text-[#DC2626]" />
                <span className="font-['Cairo',sans-serif]">{UI_COPY.hero.ctaWhatsapp[lang]}</span>
              </a>
            </div>
          </div>

          {/* Framed Portrait Column — exact 1:1 aspect ratio matching uploaded portrait */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative w-full max-w-[460px] mx-auto lg:ms-auto lg:me-0">
              {/* Subtle crimson halo behind portrait frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-6 bottom-2 rounded-2xl crimson-halo-soft blur-2xl pointer-events-none"
              />

              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#141418] border border-white/[0.08]">
                {!imgError ? (
                  <ParticlePortrait
                    src={portraitSrc}
                    alt="Adham Elsadek — Brand & Visual Designer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#141418] editorial-grain px-6 text-center">
                    <span className="text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
                      AE<span className="text-[#DC2626]">.</span>
                    </span>
                    <span className="mt-3 text-sm text-[#94A3B8]">
                      Adham Elsadek
                    </span>
                  </div>
                )}

                {/* Measured scrim caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0E]/90 via-[#0B0B0E]/40 to-transparent p-5 sm:p-6">
                  <p className="text-[13px] font-medium text-[#E2E8F0]">
                    {UI_COPY.hero.portraitCaption[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Strip Below Hero Split */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {IMPACT_METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <span className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="font-['Cairo',sans-serif] text-[14px] text-[#94A3B8]">
                {metric.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-14 sm:mt-20 border-y border-white/[0.06] bg-[#141418]/50 py-4 overflow-hidden select-none font-['Cairo',sans-serif] text-[20px] leading-[24px]">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pe-8">
              {UI_COPY.marquee.items[lang].map((item, i) => (
                <React.Fragment key={`${dup}-${i}`}>
                  <span className="font-['Cairo',sans-serif] text-[20px] font-medium text-[#94A3B8] whitespace-nowrap">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-[#DC2626]/70 shrink-0"
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
