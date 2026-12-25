import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Language, PortfolioProject, UI_COPY } from '../data/projects';
import { ProjectArtwork } from './ArtPlaceholder';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  lang: Language;
  customImage?: string;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  lang,
  customImage,
  currentIndex,
  totalCount,
  onClose,
  onPrevious,
  onNext,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState<1 | 2>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const dragOrigin = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  useEffect(() => {
    setActiveSlide(0);
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
  }, [project?.id]);

  useEffect(() => {
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
  }, [activeSlide, fullscreenOpen]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullscreenOpen) {
          setFullscreenOpen(false);
        } else {
          onClose();
        }
        return;
      }
      if (e.key === 'ArrowLeft') {
        if (lang === 'ar') onNext();
        else onPrevious();
      }
      if (e.key === 'ArrowRight') {
        if (lang === 'ar') onPrevious();
        else onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lang, fullscreenOpen, onClose, onPrevious, onNext]);

  if (!project) return null;

  const baseSlides =
    project.images && project.images.length > 0
      ? project.images
      : project.image
      ? [project.image]
      : [];
  const slides = customImage
    ? [customImage, ...baseSlides.slice(1)]
    : baseSlides;
  const hasMultipleSlides = slides.length > 1;
  const safeSlideIndex = activeSlide < slides.length ? activeSlide : 0;
  const activeSlideSrc = slides[safeSlideIndex];

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  // Touch swipe support for switching slides (or projects when single-image)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomScale > 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomScale > 1 || touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 48) return;

    const swipedLeft = deltaX < 0;
    if (hasMultipleSlides) {
      if (lang === 'ar') {
        swipedLeft ? handlePrevSlide() : handleNextSlide();
      } else {
        swipedLeft ? handleNextSlide() : handlePrevSlide();
      }
    } else {
      if (lang === 'ar') {
        swipedLeft ? onPrevious() : onNext();
      } else {
        swipedLeft ? onNext() : onPrevious();
      }
    }
  };

  // Drag-to-pan in full-screen zoom mode
  const handleZoomPointerDown = (e: React.PointerEvent) => {
    if (zoomScale === 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleZoomPointerMove = (e: React.PointerEvent) => {
    if (!dragOrigin.current || zoomScale === 1) return;
    setPan({
      x: dragOrigin.current.panX + (e.clientX - dragOrigin.current.x),
      y: dragOrigin.current.panY + (e.clientY - dragOrigin.current.y),
    });
  };

  const handleZoomPointerUp = () => {
    dragOrigin.current = null;
  };

  const toggleZoom = () => {
    if (zoomScale === 1) {
      setZoomScale(2);
    } else {
      setZoomScale(1);
      setPan({ x: 0, y: 0 });
    }
  };

  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-[1120px] max-h-[92vh] bg-[#141418] border border-white/[0.1] rounded-2xl overflow-hidden flex flex-col animate-modal-in shadow-2xl">
        {/* Top Bar */}
        <div className="px-4 py-3.5 sm:px-7 sm:py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#94A3B8] tabular-nums">
              <span>{project.client[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.sector[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>
                {currentIndex + 1} / {totalCount}
              </span>
            </div>
            <h3
              id="lightbox-title"
              className="text-base sm:text-xl font-bold text-[#F8FAFC] truncate mt-0.5"
            >
              {project.title[lang]}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeSlideSrc && (
              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                aria-label={UI_COPY.lightbox.zoomIn[lang]}
                className="w-10 h-10 rounded-lg border border-white/[0.12] flex items-center justify-center text-[#E2E8F0] hover:border-white/30 hover:bg-white/[0.06] transition-colors cursor-pointer focus-ring"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_COPY.lightbox.close[lang]}
              className="w-10 h-10 rounded-lg border border-white/[0.12] flex items-center justify-center text-[#E2E8F0] hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12">
          {/* High-res Artwork Column */}
          <div className="lg:col-span-8 bg-[#0B0B0E] flex flex-col justify-between min-h-[260px] sm:min-h-[420px]">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex-1 w-full aspect-[1024/721] flex items-center justify-center overflow-hidden bg-[#0B0B0E]"
            >
              <button
                type="button"
                onClick={() => activeSlideSrc && setFullscreenOpen(true)}
                aria-label={UI_COPY.lightbox.zoomIn[lang]}
                className="w-full h-full block cursor-zoom-in focus-ring"
              >
                <ProjectArtwork
                  project={project}
                  overrideSrc={activeSlideSrc}
                  lang={lang}
                  imgClassName="object-contain bg-[#0B0B0E]"
                />
              </button>

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-white/15 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
                  >
                    <PrevIcon className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-white/15 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
                  >
                    <NextIcon className="w-5 h-5" />
                  </button>
                  <span className="pointer-events-none absolute bottom-3 end-3 text-[12px] font-medium text-white bg-black/65 backdrop-blur-sm px-2.5 py-1 rounded tabular-nums">
                    {safeSlideIndex + 1} / {slides.length}
                  </span>
                </>
              )}
            </div>

            {hasMultipleSlides && (
              <div className="px-4 py-3 border-t border-white/[0.06] bg-[#101014] flex items-center gap-2.5 overflow-x-auto">
                {slides.map((slideSrc, idx) => (
                  <button
                    key={`${project.id}-slide-${idx}`}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`${lang === 'ar' ? 'عرض صورة' : 'View image'} ${idx + 1}`}
                    className={`relative h-12 aspect-[1024/721] rounded-md overflow-hidden border bg-[#0B0B0E] transition-colors shrink-0 cursor-pointer focus-ring ${
                      idx === safeSlideIndex
                        ? 'border-[#DC2626] ring-1 ring-[#DC2626]'
                        : 'border-white/10 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slideSrc}
                      alt={`${project.title[lang]} ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Case Details Column */}
          <div className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-s border-white/[0.08]">
            <div className="space-y-6">
              <div>
                <h4 className="text-[12px] font-semibold text-[#DC2626] mb-2">
                  {UI_COPY.lightbox.brief[lang]}
                </h4>
                <p className="text-[14px] leading-[1.7] text-[#CBD5E1]">
                  {project.brief[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <h4 className="text-[12px] font-semibold text-[#94A3B8] mb-1.5">
                  {UI_COPY.lightbox.role[lang]}
                </h4>
                <p className="text-[14px] text-[#F8FAFC] leading-relaxed">
                  {project.role[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <h4 className="text-[12px] font-semibold text-[#94A3B8] mb-1.5">
                  {UI_COPY.lightbox.deliverables[lang]}
                </h4>
                <p className="text-[14px] text-[#E2E8F0] leading-relaxed">
                  {project.deliverables[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <h4 className="text-[12px] font-semibold text-[#94A3B8] mb-1.5">
                  {UI_COPY.lightbox.tools[lang]}
                </h4>
                <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                  {project.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-1.5">
              <p className="text-[12px] text-[#94A3B8]">
                {project.tags.join(' / ')}
              </p>
              <p className="text-[11px] text-[#64748B] sm:hidden">
                {UI_COPY.lightbox.swipeHint[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Previous / Next Navigation Bar */}
        <div className="px-4 py-3 sm:px-7 sm:py-3.5 border-t border-white/[0.08] bg-[#101014] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onPrevious}
            className="inline-flex items-center gap-2 h-10 px-4 text-[13px] font-medium text-[#E2E8F0] border border-white/[0.1] rounded-lg hover:border-white/30 hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring"
          >
            <PrevIcon className="w-4 h-4" />
            <span>{UI_COPY.lightbox.previous[lang]}</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 h-10 px-4 text-[13px] font-medium text-[#E2E8F0] border border-white/[0.1] rounded-lg hover:border-white/30 hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring"
          >
            <span>{UI_COPY.lightbox.next[lang]}</span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full-Screen Zoom Viewer Overlay */}
      {fullscreenOpen && activeSlideSrc && (
        <div className="fixed inset-0 z-[120] bg-[#060608]/96 backdrop-blur-sm flex flex-col">
          <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-white/[0.08] shrink-0">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                {project.title[lang]}
                {hasMultipleSlides ? ` — ${safeSlideIndex + 1} / ${slides.length}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={
                  zoomScale === 1
                    ? UI_COPY.lightbox.zoomIn[lang]
                    : UI_COPY.lightbox.zoomOut[lang]
                }
                className="w-10 h-10 rounded-lg border border-white/15 text-[#F8FAFC] flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer focus-ring"
              >
                {zoomScale === 1 ? (
                  <ZoomIn className="w-4 h-4" />
                ) : (
                  <ZoomOut className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label={UI_COPY.lightbox.zoomOut[lang]}
                className="w-10 h-10 rounded-lg border border-white/15 text-[#F8FAFC] flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onPointerDown={handleZoomPointerDown}
            onPointerMove={handleZoomPointerMove}
            onPointerUp={handleZoomPointerUp}
            onPointerCancel={handleZoomPointerUp}
            onDoubleClick={toggleZoom}
            className={`relative flex-1 flex items-center justify-center overflow-hidden p-4 select-none ${
              zoomScale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
            style={{ touchAction: zoomScale > 1 ? 'none' : 'pan-y' }}
          >
            <img
              src={activeSlideSrc}
              alt={`${project.title[lang]} full view`}
              referrerPolicy="no-referrer"
              draggable={false}
              onClick={() => zoomScale === 1 && setZoomScale(2)}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomScale})`,
                transition: dragOrigin.current ? 'none' : 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="max-w-full max-h-full object-contain"
            />

            {hasMultipleSlides && zoomScale === 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                  className="absolute start-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
                >
                  <PrevIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
                  className="absolute end-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring"
                >
                  <NextIcon className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
