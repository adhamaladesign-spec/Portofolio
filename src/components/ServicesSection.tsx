import React from 'react';
import { ArrowDownRight, ArrowDownLeft } from 'lucide-react';
import { Language, SERVICES, UI_COPY, WORK_PROCESS } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  lang: Language;
  onChooseService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onChooseService,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const ArrowIcon = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="services"
      ref={ref}
      className={`py-16 sm:py-24 border-t border-white/[0.06] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-3">
            <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
            <span className="font-['Cairo',sans-serif] text-[14px]">{UI_COPY.services.kicker[lang]}</span>
          </div>
          <h2
            className="font-bold text-[#F8FAFC] tracking-tight leading-[1.12]"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
          >
            {UI_COPY.services.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#94A3B8]">
            {UI_COPY.services.subtitle[lang]}
          </p>
        </div>

        {/* 3 Core Services Grid — Single Elevation, Hairline Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between bg-[#141418] border border-white/[0.08] rounded-2xl p-6 sm:p-8 transition-colors hover:border-white/[0.16]"
            >
              <div>
                <span className="text-[12px] font-semibold text-[#DC2626] tabular-nums">
                  {service.index}.
                </span>
                <h3 className="mt-3 text-[21px] font-bold text-[#F8FAFC] tracking-tight leading-snug">
                  {service.title[lang]}
                </h3>
                <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.68] text-[#94A3B8]">
                  {service.summary[lang]}
                </p>

                <dl className="mt-6 pt-5 border-t border-white/[0.06] space-y-3 text-[13px]">
                  <div>
                    <dt className="text-[#94A3B8] mb-0.5">
                      {UI_COPY.services.deliverablesLabel[lang]}
                    </dt>
                    <dd className="text-[#E2E8F0] leading-relaxed">
                      {service.deliverables[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#94A3B8] mb-0.5">
                      {UI_COPY.services.bestForLabel[lang]}
                    </dt>
                    <dd className="text-[#CBD5E1]">{service.bestFor[lang]}</dd>
                  </div>
                </dl>
              </div>

              <a
                href="#contact"
                onClick={() => onChooseService(service.title[lang])}
                className="mt-7 pt-4 border-t border-white/[0.06] inline-flex items-center justify-between text-[13px] font-semibold text-[#F8FAFC] hover:text-[#DC2626] transition-colors group focus-ring rounded-sm"
              >
                <span>{UI_COPY.services.ctaPrompt[lang]}</span>
                <ArrowIcon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#DC2626] transition-colors" />
              </a>
            </article>
          ))}
        </div>

        {/* 4-Step How We Work Process Strip — Clean Hairline Row */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-white/[0.08]">
          <h3 className="font-['Cairo',sans-serif] text-[14px] font-semibold text-[#DC2626] mb-8">
            {UI_COPY.services.processTitle[lang]}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORK_PROCESS.map((step) => (
              <div key={step.id} className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-semibold text-[#DC2626] tabular-nums">
                    {step.index}
                  </span>
                  <span aria-hidden="true" className="h-[1px] flex-1 bg-white/[0.08]" />
                </div>
                <h4 className="text-[16px] font-semibold text-[#F8FAFC]">
                  {step.title[lang]}
                </h4>
                <p className="text-[14px] leading-[1.65] text-[#94A3B8]">
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
