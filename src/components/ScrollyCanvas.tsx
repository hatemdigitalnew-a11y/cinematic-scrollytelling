'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 75;
const START_FRAME = 25;
const END_FRAME = 74;
const FRAME_RANGE = END_FRAME - START_FRAME;

interface ScrollyCanvasProps {
  children?: React.ReactNode;
  onLoadComplete?: () => void;
}

export const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({
  children,
  onLoadComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const smoothProgressRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);

  // Framer Motion useScroll + useSpring Physics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 250,
    damping: 22,
    restDelta: 0.0001,
  });

  const getFramePath = useCallback((index: number): string => {
    const paddedIndex = String(index).padStart(2, '0');
    return `/seq/frame_${paddedIndex}_delay-0.067s.webp`;
  }, []);

  // Helper to draw a single image onto the canvas with cover positioning & initial reveal offset
  const renderSingleImage = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      viewportW: number,
      viewportH: number,
      verticalRevealOffset: number
    ) => {
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;

      const imgRatio = imgW / imgH;
      const viewportRatio = viewportW / viewportH;

      let drawW: number;
      let drawH: number;

      if (viewportRatio > imgRatio) {
        drawW = viewportW * 1.05;
        drawH = (viewportW * 1.05) / imgRatio;
      } else {
        drawH = viewportH * 1.05;
        drawW = (viewportH * 1.05) * imgRatio;
      }

      const isMobile = viewportW < 768;
      const isTablet = viewportW >= 768 && viewportW < 1024;

      let offsetX: number;
      let offsetY: number;

      if (isMobile) {
        offsetX = (viewportW - drawW) / 2;
        offsetY = (viewportH - drawH) / 2;
      } else {
        const targetCenterX = viewportW * (isTablet ? 0.65 : 0.72);
        const imgSubjectCenterX = drawW * 0.52;
        offsetX = targetCenterX - imgSubjectCenterX;

        if (offsetX + drawW < viewportW) {
          offsetX = viewportW - drawW;
        }
        if (offsetX > 0) {
          offsetX = 0;
        }

        offsetY = (viewportH - drawH) / 2;
      }

      offsetY += verticalRevealOffset;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    },
    []
  );

  // Sub-Frame Alpha Blending Renderer inside requestAnimationFrame
  const drawSubFrame = useCallback(
    (baseIndex: number, nextIndex: number, progressFraction: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const baseImg = imagesRef.current[baseIndex];
      if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return;

      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const isMobile = viewportW < 768;

      // Calculate initial viewport downward offset reveal (90px -> 0px over 0.0 -> 0.15 scroll)
      const currentProgress = smoothProgressRef.current;
      const initialOffsetProgress = Math.min(1, Math.max(0, currentProgress / 0.15));
      const verticalRevealOffset = (1 - initialOffsetProgress) * (isMobile ? 50 : 90);

      // Clear background with obsidian black
      ctx.fillStyle = '#0a0a0c';
      ctx.fillRect(0, 0, viewportW, viewportH);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Base Frame (100% Opacity)
      ctx.globalAlpha = 1.0;
      renderSingleImage(ctx, baseImg, viewportW, viewportH, verticalRevealOffset);

      // Next Frame Cross-Fade Alpha Blend
      if (
        nextIndex !== baseIndex &&
        progressFraction > 0.005 &&
        imagesRef.current[nextIndex] &&
        imagesRef.current[nextIndex].complete
      ) {
        ctx.globalAlpha = progressFraction;
        renderSingleImage(
          ctx,
          imagesRef.current[nextIndex],
          viewportW,
          viewportH,
          verticalRevealOffset
        );
      }

      // Reset global alpha
      ctx.globalAlpha = 1.0;

      // Apply seamless editorial dark gradient on left side for text contrast
      if (!isMobile) {
        const gradient = ctx.createLinearGradient(0, 0, viewportW * 0.6, 0);
        gradient.addColorStop(0, '#0a0a0c');
        gradient.addColorStop(0.5, 'rgba(10, 10, 12, 0.85)');
        gradient.addColorStop(0.8, 'rgba(10, 10, 12, 0.4)');
        gradient.addColorStop(1, 'rgba(10, 10, 12, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, viewportW * 0.6, viewportH);
      } else {
        const gradient = ctx.createLinearGradient(0, 0, 0, viewportH);
        gradient.addColorStop(0, 'rgba(10, 10, 12, 0.9)');
        gradient.addColorStop(0.5, 'rgba(10, 10, 12, 0.75)');
        gradient.addColorStop(1, 'rgba(10, 10, 12, 0.9)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, viewportW, viewportH);
      }
    },
    [renderSingleImage]
  );

  // High DPI Retina update
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    const currentProgress = smoothProgressRef.current;
    const clampedProgress = Math.min(1, Math.max(0, currentProgress));

    // Direct sliced frame mapping: Frame 25 -> Frame 74
    const rawFrame = START_FRAME + clampedProgress * FRAME_RANGE;
    const baseIndex = Math.floor(rawFrame);
    const nextIndex = Math.min(END_FRAME, baseIndex + 1);
    const progressFraction = rawFrame - baseIndex;

    drawSubFrame(baseIndex, nextIndex, progressFraction);
  }, [drawSubFrame]);

  // Preload all 75 frames into GPU memory before rendering
  useEffect(() => {
    let loadedCount = 0;
    const imageArray: HTMLImageElement[] = [];

    const handleImageLoad = () => {
      loadedCount++;
      const progress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
      setLoadProgress(progress);

      if (loadedCount === TOTAL_FRAMES) {
        setIsLoading(false);
        if (onLoadComplete) onLoadComplete();
        requestAnimationFrame(() => {
          updateCanvasDimensions();
          // Instantly render Frame 25 on initial page load / top
          drawSubFrame(START_FRAME, START_FRAME, 0);
        });
      }
    };

    const handleImageError = (index: number) => {
      console.warn(`Failed to load frame index ${index}`);
      handleImageLoad();
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = handleImageLoad;
      img.onerror = () => handleImageError(i);
      imageArray.push(img);
    }

    imagesRef.current = imageArray;

    return () => {
      imageArray.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [getFramePath, drawSubFrame, updateCanvasDimensions, onLoadComplete]);

  // Continuous Sliced Sub-Frame Alpha Blending Animation Loop
  useEffect(() => {
    let animationActive = true;

    const renderLoop = () => {
      if (!animationActive) return;

      if (!isLoading) {
        const currentProgress = smoothProgress.get();
        smoothProgressRef.current = currentProgress;

        const clampedProgress = Math.min(1, Math.max(0, currentProgress));

        // Direct sliced frame mapping: Frame 25 -> Frame 74
        const rawFrame = START_FRAME + clampedProgress * FRAME_RANGE;
        const baseIndex = Math.floor(rawFrame);
        const nextIndex = Math.min(END_FRAME, baseIndex + 1);
        const progressFraction = rawFrame - baseIndex;

        drawSubFrame(baseIndex, nextIndex, progressFraction);
      }

      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      animationActive = false;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [isLoading, smoothProgress, drawSubFrame]);

  // Resize listener
  useEffect(() => {
    window.addEventListener('resize', updateCanvasDimensions);
    updateCanvasDimensions();

    return () => {
      window.removeEventListener('resize', updateCanvasDimensions);
    };
  }, [updateCanvasDimensions]);

  return (
    <div ref={containerRef} className="relative h-[250vh] w-full bg-[#0a0a0c]">
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas background layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />

        {/* Preloader Overlay */}
        {isLoading && (
          <div className="scrolly-preloader absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0c] transition-opacity duration-700">
            <div className="relative flex flex-col items-center gap-6">
              <div className="relative h-20 w-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
                <span className="font-mono text-sm tracking-widest text-zinc-300 font-semibold">
                  {loadProgress}%
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 font-mono">
                  Preloading Frame Slice Engine
                </p>
                <p className="text-xs text-zinc-600">
                  Caching frames {START_FRAME}–{END_FRAME} into GPU memory
                </p>
              </div>

              <div className="h-1 w-48 overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 transition-all duration-200 ease-out"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Content Overlay (server-rendered for progressive enhancement and SEO) */}
        {children}
      </div>
    </div>
  );
};
