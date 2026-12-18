import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AtlasCard, LightingFxKind, MotionAnimKind, StyleVisualKind } from '../types';
import { getEasingById } from '../data/presetsAndSamples';

export interface LiveCardPreviewProps {
  card?: AtlasCard;
  styleCard?: AtlasCard;
  motionCard?: AtlasCard;
  lightingCard?: AtlasCard;
  headline?: string;
  subline?: string;
  bgColor?: string;
  primaryColor?: string;
  accentColor?: string;
  duration?: number;
  easingId?: string;
  aspect?: '16:9' | '9:16';
  compact?: boolean;
  replayKey?: number;
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}

export const LiveCardPreview: React.FC<LiveCardPreviewProps> = ({
  card,
  styleCard,
  motionCard,
  lightingCard,
  headline,
  subline,
  bgColor,
  primaryColor,
  accentColor,
  duration,
  easingId,
  aspect = '16:9',
  compact = false,
  replayKey = 0,
}) => {
  const activeStyle = styleCard || (card?.category === 'style' ? card : undefined);
  const activeMotion = motionCard || (card?.category === 'motion' ? card : undefined);
  const activeLighting = lightingCard || (card?.category === 'lighting' ? card : undefined);

  const baseCard = activeStyle || activeMotion || activeLighting || card;
  const palette = baseCard?.palette || ['#0A0C10', '#131720', '#E6B86A', '#38BDF8'];

  const bg = bgColor || palette[0];
  const surface = palette[1];
  const primary = primaryColor || palette[2];
  const accent = accentColor || palette[3];
  const lightBg = isLightHex(bg);

  const dur = duration || activeMotion?.defaultDuration || 0.85;
  const easing = getEasingById(easingId || activeMotion?.defaultEasingId);

  const displayHeadline =
    headline ||
    (styleCard && motionCard
      ? 'MotionDesk 实时合成'
      : baseCard?.nameZh || 'MotionDesk');
  const displaySubline =
    subline ||
    (styleCard && motionCard
      ? `${styleCard.code} × ${motionCard.code}${lightingCard ? ` × ${lightingCard.code}` : ''}`
      : baseCard?.nameEn || 'STUDIO PREVIEW');

  const animKind: MotionAnimKind | undefined = activeMotion?.animKind;
  const visualKind: StyleVisualKind | undefined = activeStyle?.visualKind;
  const fxKind: LightingFxKind | undefined = activeLighting?.fxKind;

  // For Count-up / Typewriter live loops
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (animKind !== 'count-up' && animKind !== 'typewriter' && animKind !== 'split-flap') return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 100), 55);
    return () => window.clearInterval(id);
  }, [animKind, replayKey]);

  const countValue = Math.min(986, Math.floor((tick / 75) * 986));
  const typedLen = Math.max(1, Math.floor(((tick % 80) / 70) * displayHeadline.length));
  const flapDigits = ['2026', '60FPS', '4KHD', 'LIVE'][Math.floor(tick / 25) % 4];

  const renderStyleBackdrop = () => {
    switch (visualKind) {
      case 'paper-tag':
      case 'botanical':
      case 'editorial-ink':
        return (
          <>
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(30,25,20,0.08) 1px, transparent 0)',
                backgroundSize: '12px 12px',
              }}
            />
            <div
              className="absolute inset-2.5 rounded-sm border pointer-events-none"
              style={{ borderColor: `${primary}40` }}
            />
            {visualKind === 'paper-tag' && (
              <div
                className="absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border"
                style={{ borderColor: accent, backgroundColor: bg }}
              />
            )}
            {visualKind === 'editorial-ink' && (
              <div
                className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full blur-xl opacity-20"
                style={{ backgroundColor: primary }}
              />
            )}
          </>
        );
      case 'riso-zine':
      case 'manga-halftone':
        return (
          <>
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(${primary} 1.2px, transparent 1.2px)`,
                backgroundSize: '8px 8px',
              }}
            />
            <div
              className="absolute top-2 right-2 w-10 h-10 rounded-full opacity-55 mix-blend-multiply"
              style={{ backgroundColor: accent }}
            />
            <div
              className="absolute bottom-2 left-2 w-12 h-3 -rotate-3 opacity-70"
              style={{ backgroundColor: primary }}
            />
          </>
        );
      case 'newspaper':
        return (
          <>
            <div
              className="absolute top-2 left-3 right-3 border-b-2 pb-0.5 flex justify-between text-[7px] font-mono-code opacity-65"
              style={{ borderColor: primary, color: primary }}
            >
              <span>THE DAILY ATLAS</span>
              <span>VOL. 03</span>
            </div>
            <div
              className="absolute bottom-2 left-3 right-3 h-px opacity-35"
              style={{ backgroundColor: primary }}
            />
          </>
        );
      case 'swiss-grid':
      case 'blueprint':
      case 'dark-studio':
        return (
          <>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to right, ${primary}18 1px, transparent 1px), linear-gradient(to bottom, ${primary}18 1px, transparent 1px)`,
                backgroundSize: visualKind === 'blueprint' ? '14px 14px' : '22px 22px',
              }}
            />
            {visualKind === 'swiss-grid' && (
              <div
                className="absolute top-0 right-0 w-9 h-9"
                style={{ backgroundColor: accent }}
              />
            )}
            {visualKind === 'dark-studio' && (
              <div
                className="absolute top-1.5 left-2.5 right-2.5 flex items-center justify-between text-[7px] font-mono-code opacity-60"
                style={{ color: primary }}
              >
                <span>TC 00:01:24:08</span>
                <span style={{ color: accent }}>● 60FPS</span>
              </div>
            )}
          </>
        );
      case 'dossier':
        return (
          <>
            <div
              className="absolute top-0 left-3 w-14 h-3 rounded-b text-[6px] font-mono-code flex items-center justify-center font-bold"
              style={{ backgroundColor: surface, color: primary }}
            >
              CASE #05
            </div>
            <div
              className="absolute bottom-2 right-2.5 px-1.5 py-0.5 border text-[7px] font-bold -rotate-12 opacity-80"
              style={{ borderColor: accent, color: accent }}
            >
              TOP SECRET
            </div>
          </>
        );
      case 'kodak-film':
        return (
          <>
            <div className="absolute inset-y-1 left-1.5 flex flex-col justify-between py-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="w-1.5 h-2 rounded-[1px] bg-white/20" />
              ))}
            </div>
            <div className="absolute inset-y-1 right-1.5 flex flex-col justify-between py-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="w-1.5 h-2 rounded-[1px] bg-white/20" />
              ))}
            </div>
            <div
              className="absolute bottom-1 left-5 text-[7px] font-mono-code tracking-widest opacity-80"
              style={{ color: accent }}
            >
              KODAK 400 · 35MM
            </div>
          </>
        );
      case 'vhs-tape':
        return (
          <>
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 3px)',
              }}
            />
            <div className="absolute top-1.5 left-2.5 text-[7px] font-mono-code text-white/80">
              PLAY ▶ SP
            </div>
            <div className="absolute bottom-1.5 right-2.5 text-[7px] font-mono-code" style={{ color: accent }}>
              1996.08.14
            </div>
          </>
        );
      case 'bauhaus':
        return (
          <>
            <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full" style={{ backgroundColor: accent }} />
            <div className="absolute bottom-2 left-2 w-8 h-8" style={{ backgroundColor: '#1D4ED8' }} />
            <div
              className="absolute bottom-2 left-11 w-0 h-0"
              style={{
                borderLeft: '14px solid transparent',
                borderRight: '14px solid transparent',
                borderBottom: '24px solid #EAB308',
              }}
            />
          </>
        );
      case 'liquid-glass':
      case 'holographic':
      case 'y2k-chrome':
        return (
          <>
            <motion.div
              animate={{ x: [-12, 16, -12], y: [-8, 10, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' as const }}
              className="absolute -top-6 -left-6 w-28 h-28 rounded-full blur-2xl opacity-55"
              style={{ backgroundColor: accent }}
            />
            <motion.div
              animate={{ x: [14, -14, 14], y: [8, -10, 8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const }}
              className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full blur-2xl opacity-45"
              style={{ backgroundColor: '#38BDF8' }}
            />
          </>
        );
      case 'vaporwave':
        return (
          <>
            <div
              className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full opacity-80"
              style={{
                background: `linear-gradient(180deg, #FDE047 0%, ${accent} 65%, transparent 100%)`,
              }}
            />
            <div
              className="absolute bottom-0 inset-x-0 h-1/2 opacity-45"
              style={{
                backgroundImage: `linear-gradient(to right, ${accent}55 1px, transparent 1px), linear-gradient(to bottom, #38BDF866 1px, transparent 1px)`,
                backgroundSize: '18px 10px',
                transform: 'perspective(120px) rotateX(48deg)',
                transformOrigin: 'bottom',
              }}
            />
          </>
        );
      case 'brutalist':
        return (
          <div
            className="absolute inset-2.5 border-2 pointer-events-none"
            style={{
              borderColor: primary,
              boxShadow: `4px 4px 0px ${primary}`,
            }}
          />
        );
      case 'industrial-label':
        return (
          <div
            className="absolute top-0 inset-x-0 h-2.5 opacity-90"
            style={{
              backgroundImage: `repeating-linear-gradient(-45deg, ${accent} 0 8px, #111 8px 16px)`,
            }}
          />
        );
      case 'art-deco':
        return (
          <div
            className="absolute inset-2.5 border pointer-events-none"
            style={{ borderColor: `${primary}80` }}
          >
            <div
              className="absolute inset-1 border"
              style={{ borderColor: `${primary}45` }}
            />
          </div>
        );
      case 'neon-hongkong':
        return (
          <div
            className="absolute inset-3 rounded-lg border-2 pointer-events-none"
            style={{
              borderColor: primary,
              boxShadow: `0 0 12px ${primary}90, inset 0 0 10px ${accent}55`,
            }}
          />
        );
      case 'receipt-thermal':
        return (
          <div
            className="absolute inset-x-4 top-2 bottom-2 border-x border-dashed flex flex-col justify-between p-1.5 opacity-45"
            style={{ borderColor: primary }}
          >
            <div className="border-b border-dashed" style={{ borderColor: primary }} />
            <div className="h-2.5 w-full" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${primary} 0 2px, transparent 2px 4px)` }} />
          </div>
        );
      case 'cyber-terminal':
      case 'cassette-futurism':
      case 'micro-science':
        return (
          <>
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(${primary} 1px, transparent 1px)`,
                backgroundSize: '14px 14px',
              }}
            />
            <div className="absolute top-2 left-2.5 text-[7px] font-mono-code opacity-75" style={{ color: accent }}>
              {visualKind === 'micro-science' ? 'LAB // 100μm' : 'SYS >_ ONLINE'}
            </div>
          </>
        );
      default:
        return (
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: `radial-gradient(circle at 80% 20%, ${accent}35, transparent 60%)`,
            }}
          />
        );
    }
  };

  const renderLightingOverlay = () => {
    if (!fxKind) return null;
    switch (fxKind) {
      case 'rim-light':
        return (
          <div
            className="absolute inset-2 rounded-xl pointer-events-none"
            style={{
              boxShadow: `inset 2px 2px 14px ${accent}75, inset -2px -2px 14px ${primary}75`,
              border: `1px solid ${primary}55`,
            }}
          />
        );
      case 'volumetric-beam':
        return (
          <div
            className="absolute -top-10 left-1/4 w-24 h-[170%] pointer-events-none blur-md"
            style={{
              background: `linear-gradient(180deg, ${primary}66 0%, ${accent}22 65%, transparent 100%)`,
              animation: 'pulseBeam 3.2s ease-in-out infinite',
            }}
          />
        );
      case 'window-shadow':
        return (
          <div
            className="absolute inset-0 pointer-events-none opacity-55"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-25deg, rgba(0,0,0,0.65) 0px, rgba(0,0,0,0.65) 14px, rgba(255,215,150,0.18) 14px, rgba(255,215,150,0.18) 28px)',
              filter: 'blur(2px)',
            }}
          />
        );
      case 'anamorphic-flare':
        return (
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 pointer-events-none flex items-center justify-center"
            style={{ animation: 'flareDrift 3.6s ease-in-out infinite' }}
          >
            <div
              className="w-full h-[3px] blur-[1px]"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${primary} 35%, #FFFFFF 50%, ${primary} 65%, transparent 100%)`,
                boxShadow: `0 0 16px 3px ${primary}`,
              }}
            />
          </div>
        );
      case 'neon-cyber-glow':
        return (
          <>
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full blur-2xl opacity-55 pointer-events-none"
              style={{ backgroundColor: '#EC4899' }}
            />
            <div
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-55 pointer-events-none"
              style={{ backgroundColor: '#22D3EE' }}
            />
          </>
        );
      case 'film-grain-halation':
        return (
          <>
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.4) 0.8px, transparent 0.8px)',
                backgroundSize: '4px 4px',
                animation: 'grainShift 0.35s steps(2) infinite',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 36px rgba(239,68,68,0.38)',
              }}
            />
          </>
        );
      case 'softbox-studio':
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255,255,255,0.28) 0%, transparent 72%)',
            }}
          />
        );
      case 'vignette-focus':
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, transparent 36%, rgba(0,0,0,0.82) 100%)',
            }}
          />
        );
      case 'golden-hour':
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 88% 24%, rgba(251,191,36,0.46) 0%, rgba(249,115,22,0.22) 38%, transparent 70%)',
            }}
          />
        );
      case 'chromatic-aberration':
        return (
          <div
            className="absolute inset-2 rounded-lg pointer-events-none"
            style={{
              boxShadow: '-3px 0 0 rgba(244,63,94,0.45), 3px 0 0 rgba(56,189,248,0.45)',
            }}
          />
        );
      case 'crt-scanlines':
        return (
          <>
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(0,0,0,0.65) 0px, rgba(0,0,0,0.65) 1px, transparent 1px, transparent 3px)',
              }}
            />
            <div
              className="absolute inset-x-0 h-8 pointer-events-none opacity-30"
              style={{
                background: `linear-gradient(180deg, transparent, ${primary}, transparent)`,
                animation: 'scanlineMove 2.6s linear infinite',
              }}
            />
          </>
        );
      case 'dust-motes':
        return (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { x: '18%', y: '68%', s: 4, d: '0s' },
              { x: '36%', y: '44%', s: 6, d: '0.7s' },
              { x: '58%', y: '72%', s: 3, d: '1.2s' },
              { x: '74%', y: '38%', s: 5, d: '0.4s' },
              { x: '84%', y: '64%', s: 4, d: '1.6s' },
              { x: '26%', y: '28%', s: 3, d: '0.9s' },
            ].map((m, idx) => (
              <span
                key={idx}
                className="absolute rounded-full blur-[1px]"
                style={{
                  left: m.x,
                  top: m.y,
                  width: m.s,
                  height: m.s,
                  backgroundColor: '#FDE68A',
                  animation: `dustFloat 3.4s ease-in-out ${m.d} infinite`,
                }}
              />
            ))}
          </div>
        );
      case 'prism-refraction':
        return (
          <div
            className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
            style={{
              background:
                'linear-gradient(125deg, rgba(244,63,94,0.35) 0%, rgba(250,204,21,0.28) 33%, rgba(56,189,248,0.35) 66%, rgba(192,132,252,0.38) 100%)',
            }}
          />
        );
      case 'noir-chiaroscuro':
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 44%, rgba(0,0,0,0.82) 52%, rgba(0,0,0,0.92) 100%)',
            }}
          />
        );
      case 'cyber-grid-scan':
        return (
          <div
            className="absolute inset-x-0 h-10 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.35) 85%, #38BDF8 100%)',
              animation: 'radarSweep 2.4s linear infinite',
            }}
          />
        );
      case 'warm-paper-grain':
        return (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, rgba(253,224,155,0.28) 0%, transparent 65%)',
            }}
          />
        );
      case 'cold-scifi-mist':
        return (
          <div
            className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
            style={{
              background:
                'linear-gradient(0deg, rgba(56,189,248,0.35) 0%, rgba(125,211,252,0.12) 55%, transparent 100%)',
            }}
          />
        );
      case 'spotlight-track':
        return (
          <motion.div
            animate={{ x: [-18, 18, -18] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' as const }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-36 h-[135%] pointer-events-none"
            style={{
              background:
                'conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(253,230,138,0.32) 16deg, transparent 34deg)',
            }}
          />
        );
      default:
        return null;
    }
  };

  // Determine motion variants for the main animated subject
  const getMotionProps = () => {
    const baseTransition = {
      duration: dur,
      ease: easing.bezier,
      repeat: Infinity,
      repeatDelay: 1.1,
    };

    switch (animKind) {
      case 'pop-in':
        return {
          initial: { scale: 0.62, opacity: 0 },
          animate: { scale: [0.62, 1.07, 1], opacity: [0, 1, 1] },
          transition: baseTransition,
        };
      case 'overshoot':
      case 'elastic-slide':
        return {
          initial: { x: -48, opacity: 0, skewX: -8 },
          animate: { x: [-48, 10, 0], opacity: [0, 1, 1], skewX: [-8, 2, 0] },
          transition: baseTransition,
        };
      case 'kinetic-type':
        return {
          initial: { letterSpacing: '0.24em', scale: 0.9, opacity: 0.2 },
          animate: { letterSpacing: ['0.24em', '0.02em', '0.02em'], scale: [0.9, 1.06, 1], opacity: [0.2, 1, 1] },
          transition: baseTransition,
        };
      case 'mask-reveal':
        return {
          initial: { y: 34, opacity: 0 },
          animate: { y: [34, 0, 0], opacity: [0, 1, 1] },
          transition: baseTransition,
        };
      case 'glitch-cut':
        return {
          animate: {
            x: [0, -4, 4, -2, 0, 0],
            skewX: [0, 8, -6, 2, 0, 0],
          },
          transition: { duration: Math.max(0.45, dur), repeat: Infinity, repeatDelay: 1.2 },
        };
      case 'dolly-zoom':
        return {
          animate: { scale: [0.92, 1.14, 0.92] },
          transition: { duration: Math.max(1.2, dur), ease: easing.bezier, repeat: Infinity },
        };
      case 'rack-focus':
        return {
          animate: { filter: ['blur(6px)', 'blur(0px)', 'blur(0px)', 'blur(5px)'], opacity: [0.45, 1, 1, 0.5] },
          transition: { duration: Math.max(1.4, dur), repeat: Infinity },
        };
      case 'parallax':
        return {
          animate: { x: [-10, 10, -10], y: [3, -3, 3] },
          transition: { duration: 3.2, ease: 'easeInOut' as const, repeat: Infinity },
        };
      case 'whip-pan':
        return {
          animate: { x: [60, -8, 0, 0], scaleX: [1.18, 0.98, 1, 1], opacity: [0, 1, 1, 1] },
          transition: baseTransition,
        };
      case 'ink-bleed':
        return {
          animate: { clipPath: ['circle(8% at 50% 50%)', 'circle(95% at 50% 50%)', 'circle(95% at 50% 50%)'] },
          transition: baseTransition,
        };
      case 'red-stamp':
        return {
          animate: { scale: [2.1, 0.96, 1], rotate: [-14, -8, -8], opacity: [0, 1, 1] },
          transition: { duration: Math.max(0.4, dur), repeat: Infinity, repeatDelay: 1.3 },
        };
      case 'flip-3d':
        return {
          animate: { rotateY: [-85, 8, 0, 0], opacity: [0, 1, 1, 1] },
          transition: baseTransition,
        };
      case 'zoom-punch':
        return {
          animate: { scale: [1, 1.18, 1, 1] },
          transition: { duration: Math.max(0.45, dur), repeat: Infinity, repeatDelay: 0.95 },
        };
      case 'black-flash':
        return {
          animate: { opacity: [1, 0, 0, 1, 1], scale: [1, 0.98, 1.05, 1, 1] },
          transition: { duration: 1.2, repeat: Infinity, repeatDelay: 0.8 },
        };
      case 'floating-tag':
        return {
          animate: { y: [-5, 5, -5], rotate: [-1.5, 1.5, -1.5] },
          transition: { duration: 2.8, ease: 'easeInOut' as const, repeat: Infinity },
        };
      case 'shake-impact':
        return {
          animate: { x: [0, -6, 6, -4, 4, -2, 0], rotate: [0, -1.5, 1.5, -1, 0] },
          transition: { duration: 0.45, repeat: Infinity, repeatDelay: 1.2 },
        };
      case 'zoom-out-reveal':
        return {
          animate: { scale: [1.32, 1, 1], opacity: [0.4, 1, 1] },
          transition: baseTransition,
        };
      case 'shutter-snap':
        return {
          animate: { scale: [1.08, 0.98, 1], opacity: [0.2, 1, 1] },
          transition: { duration: 0.55, repeat: Infinity, repeatDelay: 1.2 },
        };
      case 'morph-badge':
        return {
          animate: { scaleX: [0.35, 1.04, 1], borderRadius: ['999px', '14px', '14px'] },
          transition: baseTransition,
        };
      case 'magnetic-pull':
        return {
          animate: { letterSpacing: ['0.3em', '0.02em'], scale: [1.12, 1] },
          transition: baseTransition,
        };
      default:
        // Subtle living motion for style-only or lighting-only cards so zero cards are static
        return {
          animate: { y: [0, -3, 0] },
          transition: { duration: 3.4, ease: 'easeInOut' as const, repeat: Infinity },
        };
    }
  };

  const renderSpecialMotionVisual = () => {
    if (animKind === 'waveform') {
      return (
        <div className="flex items-end justify-center gap-1 h-8 mt-2">
          {[0.5, 0.9, 0.65, 1, 0.75, 0.95, 0.55, 0.85, 0.6, 0.9, 0.5].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full"
              style={{
                height: `${Math.round(h * 100)}%`,
                backgroundColor: i % 2 === 0 ? primary : accent,
                animation: `waveBar ${0.7 + (i % 4) * 0.18}s ease-in-out ${i * 0.08}s infinite`,
                transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      );
    }

    if (animKind === 'progress-ticker') {
      return (
        <div className="w-full max-w-[190px] mt-2 space-y-1">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((seg) => (
              <div key={seg} className="h-1.5 flex-1 rounded-full overflow-hidden bg-white/15">
                {seg <= 1 && (
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: dur, repeat: Infinity, repeatDelay: 0.8 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: seg === 0 ? primary : accent }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[8px] font-mono-code opacity-70" style={{ color: primary }}>
            <span>01 HOOK</span>
            <span>02 CORE</span>
            <span>03 CTA</span>
          </div>
        </div>
      );
    }

    if (animKind === 'split-screen') {
      return (
        <div className="w-full max-w-[200px] grid grid-cols-2 gap-1.5 mt-2">
          <motion.div
            animate={{ x: [-16, 0, 0] }}
            transition={{ duration: dur, repeat: Infinity, repeatDelay: 1.1 }}
            className="rounded px-2 py-1 text-[9px] font-mono-code text-center font-bold"
            style={{ backgroundColor: `${primary}28`, color: primary, border: `1px solid ${primary}55` }}
          >
            BEFORE
          </motion.div>
          <motion.div
            animate={{ x: [16, 0, 0] }}
            transition={{ duration: dur, repeat: Infinity, repeatDelay: 1.1 }}
            className="rounded px-2 py-1 text-[9px] font-mono-code text-center font-bold"
            style={{ backgroundColor: `${accent}28`, color: accent, border: `1px solid ${accent}55` }}
          >
            AFTER
          </motion.div>
        </div>
      );
    }

    if (animKind === 'orbit-ring') {
      return (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute w-28 h-28 rounded-full border border-dashed pointer-events-none opacity-45"
          style={{ borderColor: accent }}
        >
          <span
            className="absolute -top-1 left-1/2 w-2 h-2 rounded-full"
            style={{ backgroundColor: primary }}
          />
        </motion.div>
      );
    }

    if (animKind === 'highlight-sweep') {
      return (
        <div className="relative inline-block mt-1.5 px-2 py-0.5">
          <motion.div
            animate={{ scaleX: [0, 1, 1] }}
            transition={{ duration: dur, ease: easing.bezier, repeat: Infinity, repeatDelay: 1.1 }}
            style={{ transformOrigin: 'left center', backgroundColor: accent }}
            className="absolute inset-0 rounded-sm opacity-35 -rotate-1"
          />
          <span className="relative text-[10px] font-bold" style={{ color: primary }}>
            核心关键词高亮扫出
          </span>
        </div>
      );
    }

    if (animKind === 'callout-line') {
      return (
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: accent }} />
          <motion.div
            animate={{ width: [0, 38, 38] }}
            transition={{ duration: dur, repeat: Infinity, repeatDelay: 1.1 }}
            className="h-[1.5px]"
            style={{ backgroundColor: primary }}
          />
          <span
            className="text-[8px] font-mono-code px-1.5 py-0.5 rounded border"
            style={{ borderColor: `${primary}66`, color: primary }}
          >
            SPEC · 60FPS
          </span>
        </div>
      );
    }

    if (animKind === 'lower-third') {
      return (
        <div className="flex items-center gap-2 mt-2 self-start">
          <motion.div
            animate={{ scaleY: [0, 1, 1] }}
            transition={{ duration: 0.45, repeat: Infinity, repeatDelay: 1.4 }}
            className="w-1 h-7 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <div className="text-left">
            <div className="text-[10px] font-bold" style={{ color: primary }}>
              GUEST · 主讲人姓名
            </div>
            <div className="text-[8px] font-mono-code opacity-75" style={{ color: primary }}>
              MOTION DIRECTOR
            </div>
          </div>
        </div>
      );
    }

    if (animKind === 'card-fan') {
      return (
        <div className="relative h-8 w-24 mt-2 flex items-center justify-center">
          {[-14, 0, 14].map((deg, idx) => (
            <motion.div
              key={deg}
              animate={{ rotate: [0, deg, deg], x: [0, (idx - 1) * 14, (idx - 1) * 14] }}
              transition={{ duration: dur, repeat: Infinity, repeatDelay: 1.1 }}
              className="absolute w-7 h-9 rounded border"
              style={{
                backgroundColor: surface,
                borderColor: idx === 1 ? accent : `${primary}55`,
              }}
            />
          ))}
        </div>
      );
    }

    if (animKind === 'stagger-list') {
      return (
        <div className="w-full max-w-[180px] space-y-1 mt-1.5">
          {['01 风格解耦', '02 动效复用', '03 光影统一'].map((item, idx) => (
            <motion.div
              key={item}
              animate={{ opacity: [0, 1, 1], x: [-10, 0, 0] }}
              transition={{ duration: 0.45, delay: idx * 0.14, repeat: Infinity, repeatDelay: 1.3 }}
              className="text-[9px] font-mono-code px-2 py-0.5 rounded text-left"
              style={{ backgroundColor: `${primary}18`, color: primary }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      );
    }

    if (animKind === 'ticker-marquee') {
      return (
        <div className="w-full overflow-hidden mt-2 py-0.5 border-y" style={{ borderColor: `${primary}33` }}>
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
            className="whitespace-nowrap text-[8px] font-mono-code tracking-widest"
            style={{ color: accent }}
          >
            MOTIONDESK ◆ STYLE ◆ MOTION ◆ LIGHTING ◆ MOTIONDESK ◆ STYLE ◆ MOTION ◆ LIGHTING ◆
          </motion.div>
        </div>
      );
    }

    if (animKind === 'curtain-wipe') {
      return (
        <motion.div
          animate={{ x: ['-105%', '105%'] }}
          transition={{ duration: Math.max(0.7, dur), ease: easing.bezier, repeat: Infinity, repeatDelay: 1.1 }}
          className="absolute inset-y-0 w-1/3 pointer-events-none opacity-85"
          style={{
            background: `linear-gradient(90deg, ${accent}, ${primary})`,
          }}
        />
      );
    }

    return null;
  };

  const motionProps = getMotionProps();

  return (
    <div
      key={replayKey}
      className="relative w-full overflow-hidden flex flex-col items-center justify-center text-center select-none"
      style={{
        aspectRatio: aspect === '9:16' ? '9 / 16' : '16 / 9',
        backgroundColor: bg,
        color: primary,
        perspective: '900px',
      }}
    >
      {/* Layer 1: Style texture / frame backdrop */}
      {renderStyleBackdrop()}

      {/* Layer 2: Motion subject */}
      <motion.div
        {...motionProps}
        className={`relative z-10 flex flex-col items-center justify-center ${compact ? 'px-3 py-2 max-w-[92%]' : 'px-6 py-4 max-w-[88%]'}`}
        style={
          visualKind === 'liquid-glass'
            ? {
                backgroundColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.22)',
              }
            : visualKind === 'clay-3d'
              ? {
                  backgroundColor: surface,
                  borderRadius: '20px',
                  boxShadow:
                    '6px 8px 16px rgba(45,34,53,0.12), inset 3px 3px 6px rgba(255,255,255,0.9), inset -3px -3px 8px rgba(255,107,157,0.18)',
                }
              : undefined
        }
      >
        <span
          className={`font-mono-code uppercase tracking-[0.16em] ${compact ? 'text-[8px] mb-1' : 'text-[10px] mb-1.5'}`}
          style={{ color: accent }}
        >
          {displaySubline}
        </span>

        {animKind === 'count-up' ? (
          <div className={`font-mono-code font-black tabular-nums leading-none ${compact ? 'text-2xl' : 'text-4xl'}`} style={{ color: primary }}>
            +{countValue}%
          </div>
        ) : animKind === 'split-flap' ? (
          <div className="flex gap-1">
            {flapDigits.split('').map((ch, i) => (
              <span
                key={i}
                className={`font-mono-code font-bold rounded px-1.5 py-0.5 relative ${compact ? 'text-sm' : 'text-xl'}`}
                style={{ backgroundColor: surface, color: primary, border: `1px solid ${accent}55` }}
              >
                {ch}
              </span>
            ))}
          </div>
        ) : (
          <div
            className={`font-extrabold leading-tight tracking-tight ${
              compact ? 'text-[13px]' : aspect === '9:16' ? 'text-xl' : 'text-2xl'
            }`}
            style={{
              color: primary,
              textShadow:
                visualKind === 'vhs-tape' || fxKind === 'chromatic-aberration'
                  ? '-1.5px 0 rgba(244,63,94,0.85), 1.5px 0 rgba(56,189,248,0.85)'
                  : visualKind === 'neon-hongkong'
                    ? `0 0 12px ${primary}`
                    : undefined,
            }}
          >
            {animKind === 'typewriter' ? (
              <>
                {displayHeadline.slice(0, typedLen)}
                <span className="inline-block w-1.5 h-[0.9em] ml-0.5 align-middle animate-pulse" style={{ backgroundColor: accent }} />
              </>
            ) : (
              displayHeadline
            )}
          </div>
        )}

        {renderSpecialMotionVisual()}
      </motion.div>

      {/* Layer 3: Lighting & Atmosphere FX overlay */}
      {renderLightingOverlay()}

      {/* Subtle corner badge when not compact */}
      {!compact && (
        <div
          className="absolute bottom-2 right-2.5 z-20 text-[9px] font-mono-code px-1.5 py-0.5 rounded backdrop-blur-sm"
          style={{
            backgroundColor: lightBg ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
            color: lightBg ? '#0f172a' : '#e2e8f0',
          }}
        >
          {aspect} · 60FPS LIVE
        </div>
      )}
    </div>
  );
};
