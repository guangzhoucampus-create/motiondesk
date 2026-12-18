import React, { useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  Clock,
  Copy,
  Sparkles,
  Star,
  SlidersHorizontal,
} from 'lucide-react';
import { AtlasCard, CardCategory } from '../types';
import { LiveCardPreview } from './LiveCardPreview';

interface AtlasSectionProps {
  allCards: AtlasCard[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onInspectCard: (card: AtlasCard) => void;
  onSendToMix: (card: AtlasCard) => void;
  onQuickCopy: (card: AtlasCard) => void;
}

export const AtlasSection: React.FC<AtlasSectionProps> = ({
  allCards,
  favorites,
  onToggleFavorite,
  onInspectCard,
  onSendToMix,
  onQuickCopy,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | CardCategory>('all');
  const [activeSubCat, setActiveSubCat] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');

  const counts = useMemo(() => {
    const s = allCards.filter((c) => c.category === 'style').length;
    const m = allCards.filter((c) => c.category === 'motion').length;
    const l = allCards.filter((c) => c.category === 'lighting').length;
    return { all: allCards.length, style: s, motion: m, lighting: l };
  }, [allCards]);

  const subCategories = useMemo(() => {
    const pool = activeCategory === 'all' ? allCards : allCards.filter((c) => c.category === activeCategory);
    const set = new Set(pool.map((c) => c.subCategory));
    return ['全部', ...Array.from(set)];
  }, [allCards, activeCategory]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards.filter((card) => {
      if (activeCategory !== 'all' && card.category !== activeCategory) return false;
      if (activeSubCat !== '全部' && card.subCategory !== activeSubCat) return false;
      if (!q) return true;
      return (
        card.code.toLowerCase().includes(q) ||
        card.nameZh.toLowerCase().includes(q) ||
        card.nameEn.toLowerCase().includes(q) ||
        card.summary.toLowerCase().includes(q) ||
        card.tags.some((t) => t.toLowerCase().includes(q)) ||
        (card.era && card.era.toLowerCase().includes(q))
      );
    });
  }, [allCards, activeCategory, activeSubCat, searchQuery]);

  // Group by era for timeline view (styles)
  const timelineGroups = useMemo(() => {
    const stylesOnly = filteredCards.filter((c) => c.category === 'style');
    const map = new Map<string, AtlasCard[]>();
    for (const c of stylesOnly) {
      const era = c.era || '2020s';
      const arr = map.get(era) || [];
      arr.push(c);
      map.set(era, arr);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredCards]);

  const categoryBadge = (cat: CardCategory) => {
    if (cat === 'style') return { label: 'STYLE · 风格', color: '#E6B86A', bg: 'rgba(230,184,106,0.14)' };
    if (cat === 'motion') return { label: 'MOTION · 动效', color: '#38BDF8', bg: 'rgba(56,189,248,0.14)' };
    return { label: 'LIGHTING · 光影', color: '#C084FC', bg: 'rgba(192,132,252,0.14)' };
  };

  const renderCardItem = (card: AtlasCard) => {
    const isFav = favorites.includes(card.id);
    const badge = categoryBadge(card.category);

    return (
      <div
        key={card.id}
        className="group rounded-2xl border overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Live 60fps Preview Stage */}
        <div
          onClick={() => onInspectCard(card)}
          className="relative cursor-pointer overflow-hidden border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <LiveCardPreview card={card} compact />
          <div className="absolute top-2 left-2 z-20 flex items-center gap-1.5">
            <span className="text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded bg-black/70 text-white backdrop-blur-sm">
              {card.code}
            </span>
            {card.era && (
              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-black/60 text-amber-300 backdrop-blur-sm">
                {card.era}
              </span>
            )}
            {card.isCustom && (
              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-emerald-500/85 text-white">
                自定义
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(card.id);
            }}
            className="absolute top-2 right-2 z-20 p-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-white transition-transform hover:scale-110 cursor-pointer"
            title={isFav ? '取消收藏' : '收藏到我的视觉指纹库'}
          >
            <Star
              className="w-3.5 h-3.5"
              fill={isFav ? '#E6B86A' : 'none'}
              color={isFav ? '#E6B86A' : '#FFFFFF'}
            />
          </button>

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-end p-2 opacity-0 group-hover:opacity-100 z-10 pointer-events-none">
            <span className="text-[10px] font-mono-code px-2 py-1 rounded-md bg-black/80 text-white inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-amber-300" />
              点击进入调参台
            </span>
          </div>
        </div>

        {/* Card Metadata */}
        <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span
                className="text-[10px] font-mono-code font-semibold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: badge.bg, color: badge.color }}
              >
                {badge.label}
              </span>
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {card.subCategory}
              </span>
            </div>

            <div
              onClick={() => onInspectCard(card)}
              className="cursor-pointer"
            >
              <h3 className="font-bold text-[15px] leading-snug" style={{ color: 'var(--text-primary)' }}>
                {card.nameZh}
              </h3>
              <p className="text-[11px] font-mono-code mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                {card.nameEn}
              </p>
            </div>

            <p className="text-xs leading-relaxed mt-2 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
              {card.summary}
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {/* Palette Swatches & Tags */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {card.palette.map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
                <span className="text-[10px] font-mono-code ml-1" style={{ color: 'var(--text-muted)' }}>
                  {card.palette[2]}
                </span>
              </div>
              <div className="flex items-center gap-1 overflow-hidden">
                {card.tags.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-1.5 py-0.5 rounded truncate"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <button
                onClick={() => onQuickCopy(card)}
                className="py-1.5 px-2 rounded-lg text-[11px] font-medium inline-flex items-center justify-center gap-1 border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Copy className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} />
                <span>复制配方</span>
              </button>
              <button
                onClick={() => onSendToMix(card)}
                className="py-1.5 px-2 rounded-lg text-[11px] font-medium inline-flex items-center justify-center gap-1 border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-cyan-soft)',
                  borderColor: 'color-mix(in srgb, var(--accent-cyan) 30%, transparent)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <Sparkles className="w-3 h-3" />
                <span>送入混搭台</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="atlas" className="py-14 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code tracking-widest uppercase mb-1" style={{ color: 'var(--accent-gold)' }}>
              MODULE 01 · DECOUPLED LIVE ATLAS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              三库解耦实时动态图鉴
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              每张卡片均由前端引擎 60fps 实时渲染；点击任意卡片打开调参台，即可修改文案配色与缓动曲线并导出 3 种开箱即用产物。
            </p>
          </div>

          {/* Grid vs Timeline View toggle */}
          <div className="flex items-center gap-2">
            <div
              className="inline-flex rounded-xl p-1 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <button
                onClick={() => setViewMode('grid')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: viewMode === 'grid' ? 'var(--accent-gold-soft)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>图鉴网格</span>
              </button>
              <button
                onClick={() => {
                  setViewMode('timeline');
                  if (activeCategory !== 'style') {
                    setActiveCategory('style');
                    setActiveSubCat('全部');
                  }
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: viewMode === 'timeline' ? 'var(--accent-gold-soft)' : 'transparent',
                  color: viewMode === 'timeline' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>年代时间轴 (风格)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Library Switcher + Search */}
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: `全部 ${counts.all}` },
              { id: 'style' as const, label: `STYLE · 风格库 ${counts.style}` },
              { id: 'motion' as const, label: `MOTION · 动效与运镜 ${counts.motion}` },
              { id: 'lighting' as const, label: `LIGHTING · 光影氛围 ${counts.lighting}` },
            ].map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setActiveSubCat('全部');
                    if (tab.id !== 'style' && viewMode === 'timeline') setViewMode('grid');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? '#E6B86A' : 'var(--bg-card)',
                    borderColor: active ? '#E6B86A' : 'var(--border-subtle)',
                    color: active ? '#0A0C10' : 'var(--text-primary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索中英文名、编号 No.001、标签..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border text-xs focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* Sub-category filter pills */}
        <div className="flex flex-wrap gap-1.5">
          {subCategories.map((sub) => {
            const active = activeSubCat === sub;
            return (
              <button
                key={sub}
                onClick={() => setActiveSubCat(sub)}
                className="px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-cyan-soft)' : 'transparent',
                  borderColor: active
                    ? 'color-mix(in srgb, var(--accent-cyan) 40%, transparent)'
                    : 'var(--border-subtle)',
                  color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                }}
              >
                {sub}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-mono-code self-center" style={{ color: 'var(--text-muted)' }}>
            当前显示 {filteredCards.length} 张卡片
          </span>
        </div>

        {/* Content: Grid or Era Timeline */}
        {filteredCards.length === 0 ? (
          <div
            className="rounded-2xl border p-12 text-center"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              没有找到匹配「{searchQuery}」的图鉴卡片，试试清空关键词或切换分类。
            </p>
          </div>
        ) : viewMode === 'timeline' ? (
          <div className="space-y-8">
            {timelineGroups.map(([era, cards]) => (
              <div key={era} className="relative pl-6 border-l-2" style={{ borderColor: 'var(--accent-gold)' }}>
                <div
                  className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2"
                  style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--accent-gold)' }}
                />
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-lg font-extrabold font-mono-code" style={{ color: 'var(--accent-gold)' }}>
                    {era}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-secondary)' }}>
                    {cards.length} 种视觉流派
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {cards.map(renderCardItem)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredCards.map(renderCardItem)}
          </div>
        )}
      </div>
    </section>
  );
};
