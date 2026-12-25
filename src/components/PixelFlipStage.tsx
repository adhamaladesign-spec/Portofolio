import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Upload } from 'lucide-react';
import { CaseStudySlide, Language } from '../data/projects';

interface PixelFlipStageProps {
  studyId: string;
  clientName: string;
  slides: CaseStudySlide[];
  lang: Language;
  editMode: boolean;
  customImages: Record<string, string>;
  onImageSwap: (key: string, dataUrl: string) => void;
  swapLabel: string;
  dropHint: string;
}

type SweepDirection = 'rtl' | 'ltr';

const MAX_CANVAS_WIDTH = 960;
const TRANSITION_DURATION_MS = 1000;
const WIPE_ANGLE_RAD = (30 * Math.PI) / 180;
const PIXEL_BLOCK_SIZE = 9; // Subtle, refined pixelation inside the moving diagonal band

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function isExternalUrl(src: string): boolean {
  if (!/^https?:\/\//i.test(src)) return false;
  try {
    return new URL(src, window.location.origin).origin !== window.location.origin;
  } catch {
    return false;
  }
}

function drawContained(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0 || w <= 0 || h <= 0) {
    return;
  }
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

/**
 * Interactive multi-slide case-study flip viewer.
 * Swapping pages triggers a smooth 60fps directional 30°-angled wipe moving
 * right-to-left or left-to-right with a subtle pixelated band and a soft
 * center-masked crimson glow beam.
 */
export const PixelFlipStage: React.FC<PixelFlipStageProps> = ({
  studyId,
  clientName,
  slides,
  lang,
  editMode,
  customImages,
  onImageSwap,
  swapLabel,
  dropHint,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pixCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const rafRef = useRef<number>(0);
  const activeIndexRef = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);
  const imgCacheRef = useRef<Record<string, HTMLImageElement>>({});

  const resolvedSlides = useMemo(
    () =>
      slides.map((slide, idx) => ({
        ...slide,
        src: customImages[`${studyId}-slide-${idx}`] || slide.image,
      })),
    [slides, customImages, studyId]
  );

  const total = resolvedSlides.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const currentSlide = resolvedSlides[safeIndex];

  useEffect(() => {
    activeIndexRef.current = safeIndex;
  }, [safeIndex]);

  useEffect(() => {
    if (total > 0 && activeIndex >= total) {
      setActiveIndex(total - 1);
    }
  }, [total, activeIndex]);

  const stopAnimation = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.opacity = '0';
      const ctx = canvas.getContext('2d');
      if (ctx && canvas.width > 0 && canvas.height > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      stopAnimation();
    };
  }, []);

  // Preload slide images reusing same-origin browser cache
  useEffect(() => {
    let cancelled = false;

    const loadSlide = (src: string) => {
      if (!src || imgCacheRef.current[src]) return;
      const img = new Image();
      if (isExternalUrl(src)) {
        img.crossOrigin = 'anonymous';
      }
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        imgCacheRef.current[src] = img;
      };
      img.src = src;
    };

    if (resolvedSlides[safeIndex]) {
      loadSlide(resolvedSlides[safeIndex].src);
    }
    resolvedSlides.forEach((slide, idx) => {
      if (idx !== safeIndex) loadSlide(slide.src);
    });

    return () => {
      cancelled = true;
    };
  }, [resolvedSlides, safeIndex]);

  // Keep active thumbnail visible horizontally inside the strip without jumping page scroll
  const scrollThumbIntoStrip = (idx: number) => {
    const strip = stripRef.current;
    const btn = thumbRefs.current[idx];
    if (!strip || !btn) return;
    const stripRect = strip.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    if (btnRect.left < stripRect.left + 8) {
      strip.scrollBy({ left: btnRect.left - stripRect.left - 12, behavior: 'smooth' });
    } else if (btnRect.right > stripRect.right - 8) {
      strip.scrollBy({ left: btnRect.right - stripRect.right + 12, behavior: 'smooth' });
    }
  };

  const runDiagonalPixelFlip = (
    fromSrc: string,
    toSrc: string,
    toIndex: number,
    direction: SweepDirection
  ) => {
    // Cancel any ongoing flip immediately so rapid clicks always stay responsive
    stopAnimation();

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const fromImg = imgCacheRef.current[fromSrc];
    const toImg = imgCacheRef.current[toSrc];

    // Graceful instant swap for reduced-motion or unready images
    if (
      reduceMotion ||
      !stage ||
      !canvas ||
      !fromImg ||
      !toImg ||
      !fromImg.complete ||
      !toImg.complete ||
      fromImg.naturalWidth <= 0 ||
      fromImg.naturalHeight <= 0 ||
      toImg.naturalWidth <= 0 ||
      toImg.naturalHeight <= 0
    ) {
      activeIndexRef.current = toIndex;
      setActiveIndex(toIndex);
      scrollThumbIntoStrip(toIndex);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      activeIndexRef.current = toIndex;
      setActiveIndex(toIndex);
      scrollThumbIntoStrip(toIndex);
      return;
    }

    const rect = stage.getBoundingClientRect();
    const rawW = Math.max(320, Math.round(rect.width) || 320);
    const scaleDown = Math.min(1, MAX_CANVAS_WIDTH / rawW);
    const w = Math.max(280, Math.round(rawW * scaleDown));
    const h = Math.max(196, Math.round(w * (721 / 1024)));

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    if (!pixCanvasRef.current) {
      pixCanvasRef.current = document.createElement('canvas');
    }
    const pixCanvas = pixCanvasRef.current;
    const pixCtx = pixCanvas.getContext('2d');
    if (!pixCtx) {
      activeIndexRef.current = toIndex;
      setActiveIndex(toIndex);
      scrollThumbIntoStrip(toIndex);
      return;
    }

    // Geometry in a 30°-rotated frame centered on the stage
    const cx = w * 0.5;
    const cy = h * 0.5;
    const cosA = Math.cos(WIPE_ANGLE_RAD);
    const sinA = Math.sin(WIPE_ANGLE_RAD);
    const halfSpan = cx * cosA + cy * sinA;
    const rotH = w * sinA + h * cosA;
    const bandHalf = Math.max(80, Math.round(w * 0.2));

    // Pre-build a subtle pixelated crossfade buffer ONCE per transition for smooth 60fps
    const pw = Math.max(32, Math.round(w / PIXEL_BLOCK_SIZE));
    const ph = Math.max(22, Math.round(h / PIXEL_BLOCK_SIZE));
    if (pixCanvas.width !== pw || pixCanvas.height !== ph) {
      pixCanvas.width = pw;
      pixCanvas.height = ph;
    }

    const drawSubtlePixelBuffer = (mix: number) => {
      pixCtx.fillStyle = '#0B0B0E';
      pixCtx.fillRect(0, 0, pw, ph);
      pixCtx.globalAlpha = 1;
      drawContained(pixCtx, fromImg, pw, ph);
      pixCtx.globalAlpha = Math.max(0, Math.min(1, mix));
      drawContained(pixCtx, toImg, pw, ph);
      pixCtx.globalAlpha = 1;
    };

    const withRotatedClip = (rx: number, rw: number, drawFn: () => void) => {
      if (rw <= 0) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(WIPE_ANGLE_RAD);
      ctx.beginPath();
      ctx.rect(rx, -rotH, rw, rotH * 2);
      ctx.clip();
      ctx.rotate(-WIPE_ANGLE_RAD);
      ctx.translate(-cx, -cy);
      drawFn();
      ctx.restore();
    };

    // Draw initial frame synchronously and reveal canvas before updating underlying <img>
    ctx.fillStyle = '#0B0B0E';
    ctx.fillRect(0, 0, w, h);
    drawContained(ctx, fromImg, w, h);
    canvas.style.opacity = '1';

    activeIndexRef.current = toIndex;
    setActiveIndex(toIndex);
    scrollThumbIntoStrip(toIndex);

    const startX = direction === 'rtl' ? halfSpan + bandHalf : -halfSpan - bandHalf;
    const endX = direction === 'rtl' ? -halfSpan - bandHalf : halfSpan + bandHalf;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (!isMountedRef.current || !canvasRef.current) return;

      try {
        if (startTime === null) startTime = now;
        const rawT = Math.min(1, Math.max(0, (now - startTime) / TRANSITION_DURATION_MS));
        const eased = easeInOutCubic(rawT);
        const beamX = startX + (endX - startX) * eased;

        // Soft fade-in / fade-out envelope for the crimson glow beam
        const env = Math.sin(rawT * Math.PI);

        // 1. Outgoing image base
        ctx.fillStyle = '#0B0B0E';
        ctx.fillRect(0, 0, w, h);
        drawContained(ctx, fromImg, w, h);

        // 2. Incoming crisp image revealed progressively behind the 30° leading edge
        const revealX = direction === 'rtl' ? beamX : -halfSpan - bandHalf - 40;
        const revealW =
          direction === 'rtl'
            ? halfSpan + bandHalf + 40 - beamX
            : beamX - (-halfSpan - bandHalf - 40);
        withRotatedClip(revealX, revealW, () => {
          ctx.fillStyle = '#0B0B0E';
          ctx.fillRect(0, 0, w, h);
          drawContained(ctx, toImg, w, h);
        });

        // 3. Subtle feathered pixelated strip gliding along the 30° boundary
        drawSubtlePixelBuffer(0.32 + eased * 0.36);
        const drawPixelBand = (halfW: number, alpha: number) => {
          withRotatedClip(beamX - halfW, halfW * 2, () => {
            ctx.save();
            ctx.globalAlpha = alpha * Math.min(1, env * 1.45);
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(pixCanvas, 0, 0, pw, ph, 0, 0, w, h);
            ctx.restore();
          });
        };
        drawPixelBand(bandHalf, 0.32);
        drawPixelBand(bandHalf * 0.62, 0.62);
        drawPixelBand(bandHalf * 0.3, 0.88);

        // 4. Subtle crimson glow masked softly from the center, angled at 30°
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(WIPE_ANGLE_RAD);
        ctx.globalCompositeOperation = 'screen';

        // Outer soft red wash (elliptical vertical mask concentrated in the center)
        ctx.save();
        ctx.translate(beamX, 0);
        ctx.scale(bandHalf * 1.15, rotH * 0.5);
        const outerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        outerGlow.addColorStop(0, `rgba(220, 38, 38, ${(0.32 * env).toFixed(3)})`);
        outerGlow.addColorStop(0.55, `rgba(220, 38, 38, ${(0.14 * env).toFixed(3)})`);
        outerGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = outerGlow;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();

        // Inner center-masked crimson glow beam spanning ~20% of the image width
        ctx.save();
        ctx.translate(beamX, 0);
        ctx.scale(Math.max(44, w * 0.1), rotH * 0.44);
        const innerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        innerGlow.addColorStop(0, `rgba(239, 68, 68, ${(0.46 * env).toFixed(3)})`);
        innerGlow.addColorStop(0.5, `rgba(220, 38, 38, ${(0.2 * env).toFixed(3)})`);
        innerGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = innerGlow;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();

        ctx.restore();

        if (rawT < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          stopAnimation();
        }
      } catch {
        stopAnimation();
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const goTo = (index: number, explicitDirection?: SweepDirection) => {
    if (total <= 1) return;
    const targetIdx = (index + total) % total;
    const fromIdx = activeIndexRef.current;
    if (targetIdx === fromIdx) return;
    const fromSlide = resolvedSlides[fromIdx] || resolvedSlides[0];
    const toSlide = resolvedSlides[targetIdx];
    if (!fromSlide || !toSlide) return;

    // Forward flips sweep right → left; backward flips sweep left → right
    const sweepDirection: SweepDirection =
      explicitDirection || (targetIdx > fromIdx ? 'rtl' : 'ltr');

    runDiagonalPixelFlip(fromSlide.src, toSlide.src, targetIdx, sweepDirection);
  };

  const handlePrev = () => goTo(activeIndexRef.current - 1, 'ltr');
  const handleNext = () => goTo(activeIndexRef.current + 1, 'rtl');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (editMode || total <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      lang === 'ar' ? handleNext() : handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      lang === 'ar' ? handlePrev() : handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (editMode || total <= 1) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (editMode || total <= 1 || touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) lang === 'ar' ? handlePrev() : handleNext();
    else lang === 'ar' ? handleNext() : handlePrev();
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (editMode) {
      fileInputRef.current?.click();
      return;
    }
    if (total <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const isLeftHalf = clickX < rect.width / 2;
    if (lang === 'ar') {
      isLeftHalf ? handleNext() : handlePrev();
    } else {
      isLeftHalf ? handlePrev() : handleNext();
    }
  };

  const handleFileSwap = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSwap(`${studyId}-slide-${safeIndex}`, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!currentSlide) return null;

  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Main Flip Stage — exact 1024×721 A4 landscape ratio */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-label={`${clientName} ${lang === 'ar' ? 'عرض الشرائح' : 'case study slides'}`}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={handleStageClick}
        onDragOver={(e) => {
          if (!editMode) return;
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          if (!editMode) return;
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) handleFileSwap(file);
        }}
        className={`relative w-full max-w-[1024px] mx-auto aspect-[1024/721] rounded-xl overflow-hidden bg-[#0B0B0E] border border-white/[0.08] select-none focus-ring ${
          editMode ? 'cursor-pointer' : total > 1 ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* Active Slide Image */}
        <img
          src={currentSlide.src}
          alt={`${clientName} — ${
            currentSlide.caption?.[lang] || `${lang === 'ar' ? 'صفحة' : 'Page'} ${safeIndex + 1}`
          }`}
          referrerPolicy="no-referrer"
          draggable={false}
          decoding="async"
          className="w-full h-full object-contain bg-[#0B0B0E]"
        />

        {/* Directional 30° Crimson Pixel Wipe Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-0 will-change-[opacity]"
        />

        {/* Bottom Caption & Slide Number Scrim */}
        {!editMode && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="pointer-events-none absolute inset-x-3 bottom-2.5 sm:inset-x-4 sm:bottom-3.5 flex items-center justify-between gap-3">
              {currentSlide.caption ? (
                <span className="text-[11px] sm:text-[12px] font-semibold text-[#F8FAFC] bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded">
                  {currentSlide.caption[lang]}
                </span>
              ) : (
                <span />
              )}
              <span className="text-[11px] sm:text-[12px] font-semibold text-white bg-black/65 backdrop-blur-sm px-2.5 py-1 rounded tabular-nums">
                {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </>
        )}

        {/* Side Flip Arrows */}
        {!editMode && total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label={lang === 'ar' ? 'الصفحة السابقة' : 'Previous page'}
              className="absolute start-2.5 sm:start-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring backdrop-blur-sm"
            >
              <PrevIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label={lang === 'ar' ? 'الصفحة التالية' : 'Next page'}
              className="absolute end-2.5 sm:end-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer focus-ring backdrop-blur-sm"
            >
              <NextIcon className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Edit Preview Drop Zone */}
        {editMode && (
          <div
            className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 transition-colors ${
              dragOver ? 'bg-[#DC2626]/45' : 'bg-black/60 hover:bg-black/50'
            }`}
          >
            <Upload className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold text-white">
              {swapLabel} ({safeIndex + 1}/{total})
            </span>
            <span className="text-xs text-white/75">{dropHint}</span>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSwap(file);
          }}
        />
      </div>

      {/* Bottom Thumbnail & Page Strip */}
      {total > 1 && (
        <div
          ref={stripRef}
          className="max-w-[1024px] mx-auto flex items-center gap-3 overflow-x-auto pb-1"
        >
          {resolvedSlides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`${studyId}-thumb-${idx}`}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => goTo(idx)}
                className={`group flex items-center gap-3 p-1.5 pe-3 rounded-lg border transition-colors shrink-0 cursor-pointer focus-ring ${
                  isActive
                    ? 'bg-[#1A1A20] border-[#DC2626]'
                    : 'bg-[#0E0E12] border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="h-11 aspect-[1024/721] rounded overflow-hidden bg-[#0B0B0E] shrink-0">
                  <img
                    src={slide.src}
                    alt={`${clientName} ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-contain transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <div className="text-start whitespace-nowrap">
                  <span
                    className={`block text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-[#DC2626]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {slide.caption && (
                    <span
                      className={`block text-[12px] ${
                        isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {slide.caption[lang]}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
