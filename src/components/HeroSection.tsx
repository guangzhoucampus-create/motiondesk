import React, { useState } from 'react';
import { ArrowDownRight, Shuffle, Sparkles, Film, Layers } from 'lucide-react';
import { VFX_PRESETS, VfxPreset } from '../data/vfxPresets';
import { VfxCanvasCard } from './VfxCanvasCard';

interface HeroSectionProps {
  totalAtlasCount: number;
  onOpenVfxStudio: (preset: VfxPreset) => void;
}

const HERO_SHOWCASE_IDS = [
  'glass-3d-insight',
  'kpi-dashboard',
  'particle-swarm',
  'cyber-glitch',
  'hud-radar',
  'vs-duel-card',
  'audio-spectrum',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalAtlasCount,
  onOpenVfxStudio,
}) => {
  const [idx, setIdx] = useState(0);
  const currentPreset =
    VFX_PRESETS.find((p) => p.id === HERO_SHOWCASE_IDS[idx % HERO_SHOWCASE_IDS.length]) ||
    VFX_PRESETS[0];

  const nextShowcase = () => {
    setIdx((i) => (i + 1) % HERO_SHOWCASE_IDS.length);
  };

  return (
    <section id="top" className="relative pt-7 pb-9 sm:pt-10 sm:pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left compact punchy copy */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono-code font-semibold"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'color-mix(in srgb, var(--accent-gold) 35%, transparent)',
                color: 'var(--accent-gold)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>MOTIONDESK 2.0 · 60FPS 炫酷特效 + 绿幕/透明视频一键导出</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.14]" style={{ color: 'var(--text-primary)' }}>
              在线改文案与数据，
              <span style={{ color: 'var(--accent-gold)' }}>一键导出高清视频</span>
              <br />
              直接拖进剪映 / PR 开剪
            </h1>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              内置 <strong>42 套 Canvas 60fps 爆款包装卡片（30 套）与高阶特效（12 套）</strong>（3D 玻璃观点卡、数据飙升仪表盘、PK 对比卡、粒子星云、RGB 故障、HUD 雷达等），支持<strong>原背景 / 绿幕抠像 / 透明通道</strong>一键录制导出 <code>.webm</code> 与 <code>.png</code>，下方更配套 <strong>{totalAtlasCount} 张</strong>三库图鉴、混搭台与口播智能配卡。
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#vfx-studio"
                className="px-5 py-2.5 rounded-xl font-extrabold text-sm inline-flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
              >
                <Film className="w-4 h-4" />
                <span>进入 42 套包装卡片与特效工坊</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#atlas"
                className="px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 border transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Layers className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                <span>三库图鉴 ({totalAtlasCount})</span>
              </a>
            </div>
          </div>

          {/* Right Live HD Canvas VFX Showcase */}
          <div className="lg:col-span-6">
            <div
              className="rounded-2xl border p-3 shadow-2xl space-y-2.5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex items-center justify-between text-xs px-1 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="font-mono-code font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {currentPreset.code} · {currentPreset.nameZh}
                  </span>
                </div>
                <button
                  onClick={nextShowcase}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg border cursor-pointer shrink-0"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent-gold)',
                    backgroundColor: 'var(--accent-gold-soft)',
                  }}
                >
                  <Shuffle className="w-3 h-3" />
                  <span>切换特效预览</span>
                </button>
              </div>

              <div
                onClick={() => onOpenVfxStudio(currentPreset)}
                className="rounded-xl overflow-hidden border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <VfxCanvasCard
                  config={{
                    presetId: currentPreset.id,
                    headline: currentPreset.defaultHeadline,
                    subline: currentPreset.defaultSubline,
                    badge: currentPreset.defaultBadge,
                    metric: currentPreset.defaultMetric,
                    primaryColor: currentPreset.defaultPrimary,
                    accentColor: currentPreset.defaultAccent,
                    bgColor: currentPreset.defaultBg,
                    bgMode: 'original',
                    speed: 1,
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>
                  支持 16:9 / 9:16 · 绿幕 / 透明底 · 60FPS 高清导出
                </span>
                <button
                  onClick={() => onOpenVfxStudio(currentPreset)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-cyan-soft)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  🎬 改字并导出视频 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
