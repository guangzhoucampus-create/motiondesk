import React, { useEffect, useRef } from 'react';
import { VfxRenderConfig } from '../data/vfxPresets';
import { renderVfxFrame } from '../engine/vfxCanvasEngine';

interface VfxCanvasCardProps {
  config: VfxRenderConfig;
  aspect?: '16:9' | '9:16';
  resolution?: 'thumb' | 'hd';
  replayKey?: number;
  className?: string;
}

export const VfxCanvasCard: React.FC<VfxCanvasCardProps> = ({
  config,
  aspect = '16:9',
  resolution = 'thumb',
  replayKey = 0,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const configRef = useRef<VfxRenderConfig>(config);
  configRef.current = config;

  const width = aspect === '9:16' ? (resolution === 'hd' ? 720 : 360) : (resolution === 'hd' ? 1280 : 640);
  const height = aspect === '9:16' ? (resolution === 'hd' ? 1280 : 640) : (resolution === 'hd' ? 720 : 360);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    // Render an immediate frame so it's never blank
    renderVfxFrame(ctx, width, height, 1.2, configRef.current);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          startTime = performance.now();
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const loop = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsedSec = (now - startTime) / 1000;
      renderVfxFrame(ctx, width, height, elapsedSec, configRef.current);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [width, height, replayKey, config.presetId]);

  const checkerboardStyle: React.CSSProperties =
    config.bgMode === 'transparent'
      ? {
          backgroundImage:
            'linear-gradient(45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.22) 75%)',
          backgroundSize: '16px 16px',
          backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
          backgroundColor: '#131720',
        }
      : {};

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        aspectRatio: aspect === '9:16' ? '9 / 16' : '16 / 9',
        ...checkerboardStyle,
      }}
    >
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full block"
      />
    </div>
  );
};
