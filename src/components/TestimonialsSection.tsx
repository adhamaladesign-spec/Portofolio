import React from 'react';
import { Language, TESTIMONIALS, UI_COPY } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  lang,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`py-16 sm:py-24 border-t border-white/[0.06] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-3">
            <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
            <span className="font-['Cairo',sans-serif]">{UI_COPY.testimonials.kicker[lang]}</span>
          </div>
          <h2
            className="font-bold text-[#F8FAFC] tracking-tight leading-[1.12]"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
          >
            {UI_COPY.testimonials.title[lang]}
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#94A3B8]">
            {UI_COPY.testimonials.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between bg-[#141418] border border-white/[0.08] rounded-2xl p-6 sm:p-8"
            >
              <div>
                <p className="text-[15px] sm:text-[16px] leading-[1.72] text-[#E2E8F0]">
                  “{item.quote[lang]}”
                </p>
              </div>

              <figcaption className="mt-7 pt-5 border-t border-white/[0.06] space-y-3">
                <div>
                  <span className="block text-[14px] font-semibold text-[#F8FAFC]">
                    {item.author[lang]}
                  </span>
                  <span className="block text-[12px] text-[#94A3B8] mt-0.5">
                    {item.role[lang]}
                    <span aria-hidden="true" className="mx-1.5 opacity-50">
                      ·
                    </span>
                    {item.company[lang]}
                  </span>
                </div>

                <div className="font-['Cairo',sans-serif] text-[12px] text-[#CBD5E1] pt-2 border-t border-white/[0.04]">
                  <span className="text-[#DC2626] font-semibold">
                    {UI_COPY.testimonials.outcomeLabel[lang]}:
                  </span>{' '}
                  {item.outcome[lang]}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
