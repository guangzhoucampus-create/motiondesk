import React, { useState } from 'react';
import { ArrowDownRight, Shuffle, Sparkles, Sliders, Layers } from 'lucide-react';
import { AtlasCard } from '../types';
import { LiveCardPreview } from './LiveCardPreview';

interface HeroSectionProps {
  styles: AtlasCard[];
  motions: AtlasCard[];
  lighting: AtlasCard[];
  totalCount: number;
  onJumpToMix: (styleId: string, motionId: string, lightingId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  styles,
  motions,
  lighting,
  totalCount,
  onJumpToMix,
}) => {
  const [heroIdx, setHeroIdx] = useState({ s: 16, m: 5, l: 3 });

  const currentStyle = styles[heroIdx.s % styles.length] || styles[0];
  const currentMotion = motions[heroIdx.m % motions.length] || motions[0];
  const currentLighting = lighting[heroIdx.l % lighting.length] || lighting[0];

  const randomizeHero = () => {
    setHeroIdx({
      s: Math.floor(Math.random() * styles.length),
      m: Math.floor(Math.random() * motions.length),
      l: Math.floor(Math.random() * lighting.length),
    });
  };

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono-code"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'color-mix(in srgb, var(--accent-gold) 35%, transparent)',
                color: 'var(--accent-gold)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>STYLE 36 × MOTION 36 × LIGHTING 18 · 全实时 60FPS 引擎</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.14]" style={{ color: 'var(--text-primary)' }}>
              把视频包装拆成
              <span className="mx-1.5" style={{ color: 'var(--accent-gold)' }}>三套独立资产</span>
              <br />
              混搭出你的个人视觉指纹
            </h1>

            <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              <strong>MotionDesk · 动效工作台</strong> 将「视觉风格」「动效运镜」「光影氛围」彻底解耦。
              内置 <span className="font-mono-code font-semibold" style={{ color: 'var(--text-primary)' }}>{totalCount}</span> 张实时 60fps 渲染图鉴卡，支持在线调参、可视化贝塞尔曲线、三库实时混搭合成、口播/SRT 智能配卡，并一键导出 AI Agent 规范、视频提示词与 Remotion 代码。
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#atlas"
                className="px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#E6B86A',
                  color: '#0A0C10',
                }}
              >
                <Layers className="w-4 h-4" />
                <span>浏览 90+ 实时图鉴</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#mix-studio"
                className="px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 border transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Sliders className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                <span>进入三库混搭合成台</span>
              </a>
            </div>

            {/* Studio Stats */}
            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg">
              {[
                { label: 'STYLE · 风格库', value: `${styles.length}`, sub: '1850s–2020s 流派' },
                { label: 'MOTION · 动效库', value: `${motions.length}`, sub: '物理曲线 + 运镜' },
                { label: 'LIGHTING · 光影库', value: `${lighting.length}`, sub: '镜头光学与氛围' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-3 border"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="text-[10px] font-mono-code" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </div>
                  <div className="text-2xl font-extrabold font-mono-code mt-0.5" style={{ color: 'var(--text-primary)' }}>
                    {stat.value}
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Interactive Preview Stage */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl border p-3.5 shadow-2xl space-y-3"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex items-center justify-between text-xs px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono-code font-semibold" style={{ color: 'var(--text-primary)' }}>
                    LIVE COMPOSITOR · 实时三层合成预览
                  </span>
                </div>
                <button
                  onClick={randomizeHero}
                  className="inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border cursor-pointer transition-colors"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent-gold)',
                    backgroundColor: 'var(--accent-gold-soft)',
                  }}
                >
                  <Shuffle className="w-3 h-3" />
                  <span>换一组灵感</span>
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
                <LiveCardPreview
                  styleCard={currentStyle}
                  motionCard={currentMotion}
                  lightingCard={currentLighting}
                  headline="MotionDesk · 动效工作台"
                  subline={`${currentStyle.code} × ${currentMotion.code} × ${currentLighting.code}`}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-lg p-2 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[9px] font-mono-code" style={{ color: 'var(--accent-gold)' }}>STYLE</div>
                  <div className="font-semibold truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>{currentStyle.nameZh}</div>
                </div>
                <div className="rounded-lg p-2 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[9px] font-mono-code" style={{ color: 'var(--accent-cyan)' }}>MOTION</div>
                  <div className="font-semibold truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>{currentMotion.nameZh}</div>
                </div>
                <div className="rounded-lg p-2 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[9px] font-mono-code text-purple-400">LIGHTING</div>
                  <div className="font-semibold truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>{currentLighting.nameZh}</div>
                </div>
              </div>

              <button
                onClick={() => onJumpToMix(currentStyle.id, currentMotion.id, currentLighting.id)}
                className="w-full py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer"
                style={{
                  borderColor: 'color-mix(in srgb, var(--accent-cyan) 40%, transparent)',
                  backgroundColor: 'var(--accent-cyan-soft)',
                  color: 'var(--accent-cyan)',
                }}
              >
                把这组配方直接送入「混搭合成台」调参 →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
