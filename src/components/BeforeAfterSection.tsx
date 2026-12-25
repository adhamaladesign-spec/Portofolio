import React from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { CASE_STUDIES, CaseStudy, Language, UI_COPY } from '../data/projects';
import { PixelFlipStage } from './PixelFlipStage';
import { useReveal } from '../hooks/useReveal';

interface CaseStudyCardProps {
  study: CaseStudy;
  lang: Language;
  editMode: boolean;
  customImages: Record<string, string>;
  onImageSwap: (key: string, dataUrl: string) => void;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  study,
  lang,
  editMode,
  customImages,
  onImageSwap,
}) => {
  const breakdownRows = [
    { key: 'challenge', label: UI_COPY.caseStudies.labels.challenge[lang], text: study.challenge[lang] },
    { key: 'direction', label: UI_COPY.caseStudies.labels.direction[lang], text: study.direction[lang] },
    { key: 'execution', label: UI_COPY.caseStudies.labels.execution[lang], text: study.execution[lang] },
    { key: 'result', label: UI_COPY.caseStudies.labels.result[lang], text: study.result[lang] },
  ];

  const slides = study.slides;

  return (
    <article className="bg-[#141418] border border-white/[0.08] rounded-2xl overflow-hidden">
      {/* Header Row — clean unboxed metadata */}
      <div className="px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.06]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#94A3B8] mb-2 tabular-nums">
            <span className="text-[#DC2626] font-semibold">{study.index}.</span>
            <span className="font-['Cairo',sans-serif]">{study.sector[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-['Cairo',sans-serif]">{study.location[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-['Cairo',sans-serif]">{study.year}</span>
            <span aria-hidden="true">·</span>
            <span className="font-['Cairo',sans-serif]">
              {slides.length} {lang === 'ar' ? 'صفحات' : slides.length === 1 ? 'page' : 'pages'}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
            {study.client[lang]}
          </h3>
        </div>

        {/* Unboxed tools list */}
        <p className="text-[12px] text-[#94A3B8]">
          {study.tools.join(study.id === 'viral-lab' ? ' - ' : ' · ')}
        </p>
      </div>

      {/* Interactive Multi-Slide Pixel-Blur Flip Stage */}
      <PixelFlipStage
        studyId={study.id}
        clientName={study.client[lang]}
        slides={slides}
        lang={lang}
        editMode={editMode}
        customImages={customImages}
        onImageSwap={onImageSwap}
        swapLabel={lang === 'ar' ? 'استبدال الصفحة' : 'Swap page'}
        dropHint={UI_COPY.caseStudies.dropHint[lang]}
      />

      {/* Breakdown Grid — separated with hairlines, no nested bordered boxes */}
      <div className="px-6 pb-7 pt-2 sm:px-8 sm:pb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.06]">
        {breakdownRows.map((row) => (
          <div key={row.key} className="pt-4">
            <h4 className="font-['Cairo',sans-serif] text-[14px] font-semibold text-[#DC2626] mb-2">
              {row.label}
            </h4>
            <p className="text-[14px] leading-[1.65] text-[#CBD5E1]">
              {row.text}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
};

interface BeforeAfterSectionProps {
  lang: Language;
  showEditControls: boolean;
  editMode: boolean;
  onToggleEditMode: () => void;
  hasCustomImages: boolean;
  onResetImages: () => void;
  customImages: Record<string, string>;
  onImageSwap: (key: string, dataUrl: string) => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  lang,
  showEditControls,
  editMode,
  onToggleEditMode,
  hasCustomImages,
  onResetImages,
  customImages,
  onImageSwap,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="case-studies"
      ref={ref}
      className={`py-16 sm:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading + Optional Edit Preview Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-3">
              <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
              <span className="font-['Cairo',sans-serif] text-[14px]">{UI_COPY.caseStudies.kicker[lang]}</span>
            </div>
            <h2
              className="font-bold text-[#F8FAFC] tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
            >
              {lang === 'ar' ? 'دراسات الحالة' : 'Case Studies'}
            </h2>
            <p className="mt-3 font-['Cairo',sans-serif] text-[15px] sm:text-[16px] leading-[1.65] text-[#94A3B8]">
              {lang === 'ar'
                ? 'اضغط على الأسهم أو جانبي الصورة أو شريط الصفحات للتبديل بين مراحل المشروع الكاملة بتأثير بيكسل بلور تفاعلي.'
                : 'Click the arrows, either side of the frame, or the page strip below to flip through each case study with a color-matched pixel-blur transition.'}
            </p>
          </div>

          {showEditControls && (
            <div className="flex items-center gap-2.5 shrink-0">
              {hasCustomImages && (
                <button
                  type="button"
                  onClick={onResetImages}
                  className="inline-flex items-center gap-2 h-10 px-3.5 text-[13px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] border border-white/[0.1] rounded-lg hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{UI_COPY.caseStudies.resetImages[lang]}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onToggleEditMode}
                className={`inline-flex items-center gap-2 h-10 px-4 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring ${
                  editMode
                    ? 'bg-[#DC2626] border-[#DC2626] text-white'
                    : 'bg-[#141418] border-white/[0.12] text-[#E2E8F0] hover:border-white/30'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>
                  {editMode
                    ? UI_COPY.caseStudies.editPreviewOn[lang]
                    : UI_COPY.caseStudies.editPreviewOff[lang]}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Stacked Case Study Flip Decks */}
        <div className="space-y-8 sm:space-y-12">
          {CASE_STUDIES.map((study) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              lang={lang}
              editMode={editMode}
              customImages={customImages}
              onImageSwap={onImageSwap}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
