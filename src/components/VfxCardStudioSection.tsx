import React, { useMemo, useState } from 'react';
import { Film, Search, Sparkles, Sliders, Layers } from 'lucide-react';
import {
  VFX_CARD_SUBCATEGORIES,
  VFX_PRESETS,
  VfxBgMode,
  VfxCardSubCategory,
  VfxCategory,
  VfxPreset,
} from '../data/vfxPresets';
import { VfxCanvasCard } from './VfxCanvasCard';

interface VfxCardStudioSectionProps {
  onOpenStudio: (preset: VfxPreset, initialBgMode?: VfxBgMode) => void;
}

export const VfxCardStudioSection: React.FC<VfxCardStudioSectionProps> = ({ onOpenStudio }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | VfxCategory>('all');
  const [activeSubCat, setActiveSubCat] = useState<'all' | VfxCardSubCategory>('all');
  const [previewBgMode, setPreviewBgMode] = useState<VfxBgMode>('original');
  const [query, setQuery] = useState('');

  const cardCount = useMemo(() => VFX_PRESETS.filter((p) => p.category === 'card').length, []);
  const vfxCount = useMemo(() => VFX_PRESETS.filter((p) => p.category === 'vfx').length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VFX_PRESETS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeCategory !== 'vfx' && activeSubCat !== 'all') {
        if (p.category !== 'card' || p.subCategory !== activeSubCat) return false;
      }
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.nameZh.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, activeSubCat, query]);

  return (
    <section id="vfx-studio" className="py-10 sm:py-14 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-code tracking-widest uppercase mb-1.5" style={{ color: 'var(--accent-gold)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>MOTIONDESK 2.0 FLAGSHIP · 60FPS CANVAS ENGINE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {VFX_PRESETS.length} 套爆款视频包装卡片 &amp; 高阶炫酷特效工坊
            </h2>
            <p className="text-sm mt-1 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
              收录 <strong>{cardCount} 套实战包装卡片</strong> + <strong>{vfxCount} 套高阶炫酷特效</strong>，全部由原生 HTML5 Canvas 2D 60fps 实时渲染。支持在线改文案与数据、切换<strong>原背景 / 绿幕抠像 / 透明通道</strong>，一键导出高清 <code>.webm</code> 动效视频或 <code>.png</code> 直接进剪映、PR、达芬奇！
            </p>
          </div>

          {/* Quick Preview BG Mode Toggle */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            <span className="text-[11px] font-mono-code" style={{ color: 'var(--text-muted)' }}>
              预览底色:
            </span>
            <div
              className="inline-flex rounded-xl p-1 border"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
            >
              {(
                [
                  { id: 'original', label: '原背景' },
                  { id: 'greenscreen', label: '绿幕抠像' },
                  { id: 'transparent', label: '透明通道' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPreviewBgMode(m.id)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor:
                      previewBgMode === m.id
                        ? m.id === 'greenscreen'
                          ? '#16A34A'
                          : 'var(--accent-gold-soft)'
                        : 'transparent',
                    color:
                      previewBgMode === m.id
                        ? m.id === 'greenscreen'
                          ? '#FFFFFF'
                          : 'var(--accent-gold)'
                        : 'var(--text-secondary)',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Tabs + Search */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: `全部 ${VFX_PRESETS.length} 套`, icon: Sparkles },
              { id: 'card' as const, label: `爆款包装卡片 ${cardCount} 套`, icon: Layers },
              { id: 'vfx' as const, label: `高阶炫酷特效 ${vfxCount} 套`, icon: Film },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    if (tab.id === 'vfx') setActiveSubCat('all');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? '#E6B86A' : 'var(--bg-card)',
                    borderColor: active ? '#E6B86A' : 'var(--border-subtle)',
                    color: active ? '#0A0C10' : 'var(--text-primary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索聊天、K线、雷达、倒计时、字幕..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* Sub-category Pill Filter Bar for Packaging Cards */}
        {activeCategory !== 'vfx' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveSubCat('all')}
              className="px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
              style={{
                backgroundColor: activeSubCat === 'all' ? 'var(--accent-cyan-soft)' : 'transparent',
                borderColor:
                  activeSubCat === 'all'
                    ? 'color-mix(in srgb, var(--accent-cyan) 45%, transparent)'
                    : 'var(--border-subtle)',
                color: activeSubCat === 'all' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              }}
            >
              全部子分类
            </button>
            {VFX_CARD_SUBCATEGORIES.map((sub) => {
              const active = activeSubCat === sub;
              const cnt = VFX_PRESETS.filter((p) => p.category === 'card' && p.subCategory === sub).length;
              return (
                <button
                  key={sub}
                  onClick={() => setActiveSubCat(sub)}
                  className="px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-cyan-soft)' : 'transparent',
                    borderColor: active
                      ? 'color-mix(in srgb, var(--accent-cyan) 45%, transparent)'
                      : 'var(--border-subtle)',
                    color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  }}
                >
                  {sub} ({cnt})
                </button>
              );
            })}
            <span className="ml-auto text-xs font-mono-code" style={{ color: 'var(--text-muted)' }}>
              当前显示 {filtered.length} 套
            </span>
          </div>
        )}

        {/* Live Canvas Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((preset) => (
            <div
              key={preset.id}
              className="group rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {/* Live 60fps Canvas Preview */}
              <div
                onClick={() => onOpenStudio(preset, previewBgMode)}
                className="relative cursor-pointer border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <VfxCanvasCard
                  config={{
                    presetId: preset.id,
                    headline: preset.defaultHeadline,
                    subline: preset.defaultSubline,
                    badge: preset.defaultBadge,
                    metric: preset.defaultMetric,
                    primaryColor: preset.defaultPrimary,
                    accentColor: preset.defaultAccent,
                    bgColor: preset.defaultBg,
                    bgMode: previewBgMode,
                    speed: 1,
                  }}
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
                  <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-md bg-black/75 text-amber-300 backdrop-blur-sm">
                    {preset.code}
                  </span>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md backdrop-blur-sm"
                    style={{
                      backgroundColor:
                        preset.category === 'card' ? 'rgba(56,189,248,0.85)' : 'rgba(168,85,247,0.85)',
                      color: '#FFFFFF',
                    }}
                  >
                    {preset.subCategory || (preset.category === 'card' ? '实战包装卡' : '高阶特效')}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                  <span className="px-3.5 py-2 rounded-xl bg-black/85 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xl border border-amber-400/50">
                    <Film className="w-3.5 h-3.5 text-amber-300" />
                    <span>进入调参 &amp; 导出高清视频</span>
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-[15px]" style={{ color: 'var(--text-primary)' }}>
                      {preset.nameZh}
                    </h3>
                    <span className="text-[10px] font-mono-code shrink-0" style={{ color: 'var(--text-muted)' }}>
                      60FPS
                    </span>
                  </div>
                  <p className="text-[11px] font-mono-code mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {preset.nameEn}
                  </p>
                  <p className="text-xs leading-relaxed mt-2 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {preset.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1">
                    {preset.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-1.5 py-0.5 rounded"
                        style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenStudio(preset, previewBgMode)}
                    className="w-full py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold)',
                      border: '1px solid color-mix(in srgb, var(--accent-gold) 35%, transparent)',
                    }}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>🎬 改文案 / 切绿幕透明 / 导出 .webm 视频</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
