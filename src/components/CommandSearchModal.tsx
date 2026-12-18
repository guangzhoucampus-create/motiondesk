import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight, Film } from 'lucide-react';
import { AtlasCard } from '../types';
import { VFX_PRESETS, VfxPreset } from '../data/vfxPresets';

interface CommandSearchModalProps {
  open: boolean;
  allCards: AtlasCard[];
  onClose: () => void;
  onSelectCard: (card: AtlasCard) => void;
  onSelectVfx: (preset: VfxPreset) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  allCards,
  onClose,
  onSelectCard,
  onSelectVfx,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const vfxResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VFX_PRESETS.slice(0, 6);
    return VFX_PRESETS.filter(
      (p) =>
        p.code.toLowerCase().includes(q) ||
        p.nameZh.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [query]);

  const atlasResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCards.slice(0, 8);
    return allCards
      .filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          c.nameZh.toLowerCase().includes(q) ||
          c.nameEn.toLowerCase().includes(q) ||
          c.subCategory.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [allCards, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cyan)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索 42 套包装卡片/特效导出 + 90 张三库图鉴..."
            className="w-full bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button onClick={onClose} className="p-1 rounded-lg cursor-pointer" style={{ color: 'var(--text-muted)' }}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2.5 space-y-3">
          {vfxResults.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code font-bold uppercase" style={{ color: 'var(--accent-gold)' }}>
                🎬 爆款包装卡片与高阶特效（支持导出 .webm / .png）
              </div>
              {vfxResults.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectVfx(p);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: 'var(--bg-secondary)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Film className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold)' }} />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        <span className="font-mono-code mr-1.5" style={{ color: 'var(--accent-gold)' }}>
                          {p.code}
                        </span>
                        {p.nameZh}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {p.nameEn} · 可导出高清视频
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                </button>
              ))}
            </div>
          )}

          {atlasResults.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code font-bold uppercase" style={{ color: 'var(--accent-cyan)' }}>
                三库视觉图鉴（90+ 风格 / 动效 / 光影）
              </div>
              {atlasResults.map((card) => (
                <button
                  key={card.id}
                  onClick={() => {
                    onSelectCard(card);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-3 cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: 'var(--bg-secondary)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: card.palette[3] }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        <span className="font-mono-code mr-1.5" style={{ color: 'var(--accent-cyan)' }}>
                          {card.code}
                        </span>
                        {card.nameZh}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {card.nameEn} · {card.subCategory}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                </button>
              ))}
            </div>
          )}

          {vfxResults.length === 0 && atlasResults.length === 0 && (
            <div className="py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              没有匹配的动效或图鉴卡片
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
