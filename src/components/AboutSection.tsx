import React from 'react';
import {
  EXPERIENCE_ITEMS,
  Language,
  SKILL_GROUPS,
  UI_COPY,
} from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-16 sm:py-24 border-t border-white/[0.06] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Row: Bio + Education & Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Bio & Education */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-3">
                <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
                <span className="font-['Cairo',sans-serif]">{UI_COPY.about.kicker[lang]}</span>
              </div>
              <h2
                className="font-bold text-[#F8FAFC] tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
              >
                {UI_COPY.about.title[lang]}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.72] text-[#94A3B8]">
              <p className="text-[#CBD5E1]">{UI_COPY.about.bio1[lang]}</p>
              <p>{UI_COPY.about.bio2[lang]}</p>
            </div>

            {/* Education Block */}
            <div className="pt-6 border-t border-white/[0.08]">
              <h3 className="font-['Cairo',sans-serif] text-[12px] font-semibold text-[#DC2626] mb-2">
                {UI_COPY.about.educationTitle[lang]}
              </h3>
              <p className="text-[15px] font-medium text-[#F8FAFC]">
                {UI_COPY.about.educationDegree[lang]}
              </p>
            </div>

            {/* Capabilities & Grouped Skills — clean unboxed typographic lists */}
            <div className="pt-6 border-t border-white/[0.08] space-y-6">
              <h3 className="font-['Cairo',sans-serif] text-[12px] font-semibold text-[#DC2626]">
                {UI_COPY.about.skillsTitle[lang]}
              </h3>

              <div className="space-y-5">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="pb-4 border-b border-white/[0.05] last:border-b-0 last:pb-0"
                  >
                    <h4 className="font-['Cairo',sans-serif] text-[13px] font-semibold text-[#F8FAFC] mb-2">
                      {group.title[lang]}
                    </h4>
                    <p className="text-[14px] leading-[1.75] text-[#94A3B8]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clean Hairline Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="bg-[#141418] border border-white/[0.08] rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight">
                  {UI_COPY.about.experienceTitle[lang]}
                </h3>
                <span className="text-[12px] text-[#94A3B8] tabular-nums">
                  {EXPERIENCE_ITEMS.length} {lang === 'en' ? 'Roles' : 'محطات'}
                </span>
              </div>

              <ol className="divide-y divide-white/[0.06]">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <li
                    key={item.id}
                    className="py-5 first:pt-6 last:pb-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-[12px] font-medium text-[#DC2626] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-[17px] font-semibold text-[#F8FAFC] group-hover:text-white transition-colors">
                          {item.company[lang]}
                        </h4>
                        <p className="mt-0.5 text-[14px] text-[#CBD5E1]">
                          {item.role[lang]}
                          {item.context ? (
                            <span className="text-[#94A3B8]">
                              {' '}
                              ({item.context[lang]})
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>

                    <div className="ps-8 sm:ps-0 font-['Cairo',sans-serif] text-[13px] text-[#94A3B8] whitespace-nowrap shrink-0">
                      {item.market[lang]}
                      <span aria-hidden="true" className="mx-1.5 opacity-50">
                        ·
                      </span>
                      {item.type[lang]}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
