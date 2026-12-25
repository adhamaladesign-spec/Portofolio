import React, { useEffect, useRef, useState } from 'react';

interface ParticlePortraitProps {
  src: string;
  alt: string;
  onError: () => void;
}

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  angle: number;
  scatterMult: number;
  active: boolean;
}

/**
 * Interactive pixel-dispersion portrait:
 * Hovering over the portrait dissolves the area under the cursor into
 * fine stippled particles sampled from the portrait's exact RGB colors,
 * scattering organically outward and reforming smoothly as the pointer moves away.
 */
export const ParticlePortrait: React.FC<ParticlePortraitProps> = ({
  src,
  alt,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);

    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let isLoopRunning = false;
    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;
    let size = 460;
    let dpr = 1;

    // Offscreen base image canvas (exact aspect fit)
    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d');

    // Offscreen erosion mask canvas (stores decaying hover holes)
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    let particles: Particle[] = [];

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    const buildScene = () => {
      if (cancelled || !container || !baseCtx || !maskCtx) return;

      const rect = container.getBoundingClientRect();
      size = Math.max(240, Math.round(rect.width || 460));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      baseCanvas.width = size;
      baseCanvas.height = size;
      maskCanvas.width = size;
      maskCanvas.height = size;

      // Draw image with object-contain framing into baseCanvas
      baseCtx.clearRect(0, 0, size, size);
      baseCtx.fillStyle = '#141418';
      baseCtx.fillRect(0, 0, size, size);

      const scale = Math.min(size / img.naturalWidth, size / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (size - drawW) / 2;
      const offsetY = (size - drawH) / 2;
      baseCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Clear mask
      maskCtx.clearRect(0, 0, size, size);

      // Sample RGB pixels into fine stippled particles
      let imgData: ImageData;
      try {
        imgData = baseCtx.getImageData(0, 0, size, size);
      } catch {
        // Canvas tainted — keep plain <img>
        return;
      }

      const data = imgData.data;
      const step = size >= 420 ? 3.5 : 4;
      const nextParticles: Particle[] = [];

      for (let y = 0; y < size; y += step) {
        const py = Math.min(size - 1, Math.floor(y));
        for (let x = 0; x < size; x += step) {
          const px = Math.min(size - 1, Math.floor(x));
          const i = (py * size + px) * 4;
          const a = data[i + 3];
          if (a < 40) continue;

          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Slight organic jitter so rest/scatter feels natural like film grain
          const seed = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
          const rand = seed - Math.floor(seed);

          nextParticles.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            size: 1.55 + rand * 1.45,
            color: `rgb(${r},${g},${b})`,
            angle: rand * Math.PI * 2,
            scatterMult: 0.65 + rand * 0.9,
            active: false,
          });
        }
      }

      particles = nextParticles;
      // Draw initial crisp frame
      ctx.drawImage(baseCanvas, 0, 0, size, size);
      setReady(true);
    };

    // Temporary scratch canvas to compose eroded portrait cleanly
    const composeCanvas = document.createElement('canvas');
    const composeCtx = composeCanvas.getContext('2d');

    let maskHasHoles = false;
    let maskFadeFrames = 0;

    const BRUSH_RADIUS = 88;
    const SPRING = 0.085;
    const DAMPING = 0.81;

    const renderFrame = () => {
      if (cancelled || !baseCtx || !maskCtx || !composeCtx) {
        isLoopRunning = false;
        return;
      }

      if (composeCanvas.width !== size || composeCanvas.height !== size) {
        composeCanvas.width = size;
        composeCanvas.height = size;
      }

      // 1. Softly fade old erosion holes back in over time
      if (maskHasHoles) {
        maskCtx.globalCompositeOperation = 'destination-out';
        maskCtx.fillStyle = 'rgba(0,0,0,0.065)';
        maskCtx.fillRect(0, 0, size, size);
        maskCtx.globalCompositeOperation = 'source-over';
        maskFadeFrames += 1;
      }

      // 2. Stamp fresh soft radial hole at pointer position
      if (pointerActive) {
        const holeGrad = maskCtx.createRadialGradient(
          pointerX,
          pointerY,
          BRUSH_RADIUS * 0.08,
          pointerX,
          pointerY,
          BRUSH_RADIUS
        );
        holeGrad.addColorStop(0, 'rgba(0,0,0,0.92)');
        holeGrad.addColorStop(0.5, 'rgba(0,0,0,0.58)');
        holeGrad.addColorStop(0.82, 'rgba(0,0,0,0.18)');
        holeGrad.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = holeGrad;
        maskCtx.beginPath();
        maskCtx.arc(pointerX, pointerY, BRUSH_RADIUS, 0, Math.PI * 2);
        maskCtx.fill();
        maskHasHoles = true;
        maskFadeFrames = 0;
      }

      // 3. Draw dark surface base + eroded portrait using composeCanvas
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, size, size);

      composeCtx.clearRect(0, 0, size, size);
      composeCtx.globalCompositeOperation = 'source-over';
      composeCtx.drawImage(baseCanvas, 0, 0, size, size);
      composeCtx.globalCompositeOperation = 'destination-out';
      composeCtx.drawImage(maskCanvas, 0, 0, size, size);
      composeCtx.globalCompositeOperation = 'source-over';

      ctx.drawImage(composeCanvas, 0, 0, size, size);

      // 4. Update & draw only active/displaced stippled particles
      let anyMoving = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let forceApplied = false;
        if (pointerActive) {
          const dx = p.homeX - pointerX;
          const dy = p.homeY - pointerY;
          const distSq = dx * dx + dy * dy;
          const rSq = BRUSH_RADIUS * BRUSH_RADIUS;

          if (distSq < rSq) {
            const dist = Math.sqrt(distSq) || 0.001;
            const norm = 1 - dist / BRUSH_RADIUS;
            const easeForce = norm * norm * 16.5 * p.scatterMult;

            // Mix radial outward scatter with each particle's seeded angle for organic spray
            const dirX = dx / dist;
            const dirY = dy / dist;
            const jitterX = Math.cos(p.angle);
            const jitterY = Math.sin(p.angle);

            p.vx += (dirX * 0.72 + jitterX * 0.45) * easeForce * 0.42;
            p.vy += (dirY * 0.72 + jitterY * 0.45) * easeForce * 0.42;
            p.active = true;
            forceApplied = true;
          }
        }

        if (!p.active && !forceApplied) continue;

        // Spring back toward home coordinate
        const homeDx = p.homeX - p.x;
        const homeDy = p.homeY - p.y;
        p.vx += homeDx * SPRING;
        p.vy += homeDy * SPRING;
        p.vx *= DAMPING;
        p.vy *= DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.hypot(p.x - p.homeX, p.y - p.homeY);
        const speed = Math.abs(p.vx) + Math.abs(p.vy);

        if (!forceApplied && disp < 0.35 && speed < 0.08) {
          p.x = p.homeX;
          p.y = p.homeY;
          p.vx = 0;
          p.vy = 0;
          p.active = false;
          continue;
        }

        anyMoving = true;

        // Gradual fade as particle disperses away from its home pixel
        const alpha = Math.max(0.08, Math.min(1, 1 - disp / 92));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }

      ctx.globalAlpha = 1;

      if (maskHasHoles && maskFadeFrames > 65 && !pointerActive) {
        maskCtx.clearRect(0, 0, size, size);
        maskHasHoles = false;
      }

      if (pointerActive || anyMoving || maskHasHoles) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        // Completely settled — draw razor-sharp original image and sleep loop
        ctx.drawImage(baseCanvas, 0, 0, size, size);
        isLoopRunning = false;
      }
    };

    const startLoop = () => {
      if (!isLoopRunning && !cancelled) {
        isLoopRunning = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      pointerX = -9999;
      pointerY = -9999;
      startLoop();
    };

    const handleResize = () => {
      if (img.complete && img.naturalWidth > 0) {
        buildScene();
      }
    };

    img.onload = () => {
      buildScene();
    };
    img.onerror = () => {
      onErrorRef.current();
    };
    img.src = src;

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerenter', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerenter', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [src]);

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#141418]">
      {/* Always-present crisp image fallback (visible on mobile, reduced-motion & initial load) */}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={onError}
        className={`w-full h-full object-contain bg-[#141418] transition-opacity duration-200 ${
          ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
      {/* Interactive dispersion canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full block transition-opacity duration-200 ${
          ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
    </div>
  );
};
