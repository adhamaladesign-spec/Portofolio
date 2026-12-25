import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input[type="range"], label, summary';

/**
 * Dual-layer trailing custom cursor:
 * - Solid crimson dot locked precisely to the pointer.
 * - Translucent crimson circle smoothly trailing behind on mouse movement
 *   and settling back concentrically when idle.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reduceMotion.matches);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reduceMotion.addEventListener('change', evaluate);

    return () => {
      finePointer.removeEventListener('change', evaluate);
      reduceMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovered = false;
    let pressed = false;
    let rafId = 0;

    const setVisibility = (isVisible: boolean) => {
      visible = isVisible;
      const opacity = isVisible ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const applyDotTransform = () => {
      const dotScale = pressed ? 0.75 : hovered ? 1.15 : 1;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
    };

    const animate = () => {
      const ease = 0.14;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      const ringScale = pressed ? 0.85 : hovered ? 1.38 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisibility(true);
      }

      const target = e.target as HTMLElement | null;
      const isTextField = Boolean(
        target?.closest('input:not([type="range"]), textarea, select, [contenteditable="true"]')
      );
      if (isTextField) {
        setVisibility(false);
        return;
      }

      hovered = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      ring.dataset.hover = hovered ? 'true' : 'false';
      applyDotTransform();
    };

    const handleMouseDown = () => {
      pressed = true;
      applyDotTransform();
    };

    const handleMouseUp = () => {
      pressed = false;
      applyDotTransform();
    };

    const handleMouseLeave = () => {
      setVisibility(false);
    };

    const handleMouseEnter = () => {
      if (mouseX >= 0 && mouseY >= 0) {
        setVisibility(true);
      }
    };

    document.documentElement.classList.add('has-custom-cursor');
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot"
        style={{ opacity: 0 }}
      />
    </>
  );
};
