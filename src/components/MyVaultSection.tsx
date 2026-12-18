import React, { useRef, useState } from 'react';
import {
  Plus,
  Download,
  Upload,
  Trash2,
  Star,
  Sparkles,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { AtlasCard, CardCategory, MixRecipe, VaultExportData } from '../types';
import { LiveCardPreview } from './LiveCardPreview';

interface MyVaultSectionProps {
  allCards: AtlasCard[];
  favorites: string[];
  savedMixes: MixRecipe[];
  customCards: AtlasCard[];
  onToggleFavorite: (id: string) => void;
  onDeleteMix: (id: string) => void;
  onLoadMix: (mix: MixRecipe) => void;
  onCreateCustomCard: (card: AtlasCard) => void;
  onDeleteCustomCard: (id: string) => void;
  onInspectCard: (card: AtlasCard) => void;
  onImportVault: (data: VaultExportData) => void;
  onNotify: (msg: string) => void;
}

export const MyVaultSection: React.FC<MyVaultSectionProps> = ({
  allCards,
  favorites,
  savedMixes,
  customCards,
  onToggleFavorite,
  onDeleteMix,
  onLoadMix,
  onCreateCustomCard,
  onDeleteCustomCard,
  onInspectCard,
  onImportVault,
  onNotify,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeVaultTab, setActiveVaultTab] = useState<'favorites' | 'mixes' | 'custom'>('favorites');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Create card form state
  const [category, setCategory] = useState<CardCategory>('style');
  const [nameZh, setNameZh] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [subCategory] = useState('个人专属');
  const [summary, setSummary] = useState('');
  const [bgColor, setBgColor] = useState('#0D1117');
  const [primaryColor, setPrimaryColor] = useState('#E6B86A');
  const [accentColor, setAccentColor] = useState('#38BDF8');
  const [agentConfig, setAgentConfig] = useState('');

  const favoriteCards = allCards.filter((c) => favorites.includes(c.id));
  const cardById = new Map(allCards.map((c) => [c.id, c]));

  const handleExportJson = () => {
    const payload: VaultExportData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      favorites,
      savedMixes,
      customCards,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'motiondesk-vault.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('已导出个人视觉指纹备份 (motiondesk-vault.json)');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as VaultExportData;
        if (!parsed || !Array.isArray(parsed.favorites)) {
          throw new Error('invalid');
        }
        onImportVault({
          version: parsed.version || '1.0',
          exportedAt: parsed.exportedAt || new Date().toISOString(),
          favorites: parsed.favorites || [],
          savedMixes: Array.isArray(parsed.savedMixes) ? parsed.savedMixes : [],
          customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
        });
      } catch {
        onNotify('导入失败：请选择有效的 motiondesk-vault.json 备份文件');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSubmitCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameZh.trim()) {
      onNotify('请填写卡片中文名称');
      return;
    }
    const nextNum = 91 + customCards.length;
    const newCard: AtlasCard = {
      id: `custom-${Date.now()}`,
      code: `No.${String(nextNum).padStart(3, '0')}`,
      category,
      subCategory: subCategory.trim() || '个人专属',
      nameZh: nameZh.trim(),
      nameEn: nameEn.trim() || 'Custom Visual Card',
      summary: summary.trim() || '用户自定义沉淀的专属视频包装资产卡片。',
      era: category === 'style' ? '2020s' : undefined,
      palette: [bgColor, bgColor, primaryColor, accentColor],
      tags: ['自定义', subCategory.trim() || '专属'],
      useCases: ['个人频道专属包装'],
      visualKind: category === 'style' ? 'dark-studio' : undefined,
      animKind: category === 'motion' ? 'pop-in' : undefined,
      fxKind: category === 'lighting' ? 'rim-light' : undefined,
      defaultDuration: 0.7,
      defaultEasingId: 'elastic-overshoot',
      agentConfig:
        agentConfig.trim() ||
        `使用主色 ${primaryColor}、强调色 ${accentColor} 与底色 ${bgColor}，呈现「${nameZh.trim()}」专属视觉规范。`,
      videoPrompt: `custom ${nameEn.trim() || nameZh.trim()} video packaging style, palette ${bgColor} ${primaryColor} ${accentColor}, 60fps studio motion graphics`,
      remotionHint: '可在 MotionDesk 调参台进一步微调文案、时长与缓动曲线后复制组件代码。',
      isCustom: true,
    };

    onCreateCustomCard(newCard);
    setNameZh('');
    setNameEn('');
    setSummary('');
    setAgentConfig('');
    setShowCreateModal(false);
    setActiveVaultTab('custom');
  };

  return (
    <section id="my-vault" className="py-14 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code tracking-widest uppercase mb-1 text-purple-400">
              MODULE 05 · PERSONAL VISUAL FINGERPRINT VAULT
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              我的视觉指纹库
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              所有收藏、三库混搭配方与新建专属卡片均自动存于本地，支持一键导出 JSON 备份与跨设备恢复。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
            >
              <Plus className="w-4 h-4" />
              <span>新建专属卡片</span>
            </button>
            <button
              onClick={handleExportJson}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
              <span>导出 JSON 备份</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Upload className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
              <span>导入 JSON 恢复</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Vault Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'favorites' as const, label: `已收藏卡片 (${favoriteCards.length})` },
            { id: 'mixes' as const, label: `保存的混搭配方 (${savedMixes.length})` },
            { id: 'custom' as const, label: `我的自定义卡片 (${customCards.length})` },
          ].map((t) => {
            const active = activeVaultTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveVaultTab(t.id)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-gold-soft)' : 'var(--bg-card)',
                  borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Favorites */}
        {activeVaultTab === 'favorites' && (
          favoriteCards.length === 0 ? (
            <div className="rounded-2xl border p-10 text-center" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
              <Star className="w-7 h-7 mx-auto mb-2 opacity-40" style={{ color: 'var(--accent-gold)' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                还没有收藏卡片，去上方图鉴点亮 ★ 就能沉淀你的常用视觉资产。
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {favoriteCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl border overflow-hidden flex flex-col"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                >
                  <div onClick={() => onInspectCard(card)} className="cursor-pointer">
                    <LiveCardPreview card={card} compact />
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                        {card.code} · {card.nameZh}
                      </div>
                      <div className="text-[10px] font-mono-code truncate" style={{ color: 'var(--text-muted)' }}>
                        {card.nameEn}
                      </div>
                    </div>
                    <button
                      onClick={() => onToggleFavorite(card.id)}
                      className="p-1.5 rounded-lg cursor-pointer"
                      title="取消收藏"
                    >
                      <Star className="w-4 h-4" fill="#E6B86A" color="#E6B86A" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Tab 2: Saved Mixes */}
        {activeVaultTab === 'mixes' && (
          savedMixes.length === 0 ? (
            <div className="rounded-2xl border p-10 text-center" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
              <Sparkles className="w-7 h-7 mx-auto mb-2 opacity-40" style={{ color: 'var(--accent-cyan)' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                还没有保存的三库混搭配方，在「实时混搭合成台」调好组合后点击「保存到我的指纹库」即可。
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedMixes.map((mix) => {
                const s = cardById.get(mix.styleId);
                const m = cardById.get(mix.motionId);
                const l = cardById.get(mix.lightingId);
                return (
                  <div
                    key={mix.id}
                    className="rounded-2xl border overflow-hidden flex flex-col"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  >
                    {s && m && l && (
                      <LiveCardPreview
                        styleCard={s}
                        motionCard={m}
                        lightingCard={l}
                        headline={mix.headline}
                        subline={mix.subline}
                        compact
                      />
                    )}
                    <div className="p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                          {mix.name}
                        </div>
                        <span className="text-[10px] font-mono-code" style={{ color: 'var(--text-muted)' }}>
                          {mix.createdAt}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-code" style={{ color: 'var(--text-secondary)' }}>
                        {s?.nameZh} × {m?.nameZh} × {l?.nameZh}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => onLoadMix(mix)}
                          className="flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                          style={{ backgroundColor: 'var(--accent-cyan-soft)', color: 'var(--accent-cyan)' }}
                        >
                          载入混搭台
                        </button>
                        <button
                          onClick={() => onDeleteMix(mix.id)}
                          className="p-1.5 rounded-lg border cursor-pointer"
                          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                          title="删除配方"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}

        {/* Tab 3: Custom Cards */}
        {activeVaultTab === 'custom' && (
          customCards.length === 0 ? (
            <div className="rounded-2xl border p-10 text-center" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
              <Plus className="w-7 h-7 mx-auto mb-2 opacity-40" style={{ color: 'var(--accent-gold)' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                点击右上角「+ 新建专属卡片」，即可把你的频道配色、专属字幕或独家光影沉淀到图鉴与全局搜索中。
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {customCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl border overflow-hidden flex flex-col"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                >
                  <div onClick={() => onInspectCard(card)} className="cursor-pointer">
                    <LiveCardPreview card={card} compact />
                  </div>
                  <div className="p-3 space-y-2">
                    <div>
                      <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                        {card.code} · {card.nameZh}
                      </div>
                      <div className="text-[11px] mt-0.5 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                        {card.summary}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onInspectCard(card)}
                        className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold)' }}
                      >
                        <SlidersHorizontal className="w-3 h-3" />
                        <span>调参导出</span>
                      </button>
                      <button
                        onClick={() => onDeleteCustomCard(card.id)}
                        className="p-1.5 rounded-lg border cursor-pointer"
                        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                        title="删除自定义卡片"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Create Custom Card Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setShowCreateModal(false)}
        >
          <form
            onSubmit={handleSubmitCustomCard}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border p-5 space-y-4 shadow-2xl"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                + 新建专属视觉卡片
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'style', label: '风格库' },
                  { id: 'motion', label: '动效库' },
                  { id: 'lighting', label: '光影库' },
                ] as const
              ).map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className="py-2 rounded-xl text-xs font-bold border cursor-pointer"
                  style={{
                    backgroundColor: category === c.id ? '#E6B86A' : 'var(--bg-secondary)',
                    borderColor: category === c.id ? '#E6B86A' : 'var(--border-subtle)',
                    color: category === c.id ? '#0A0C10' : 'var(--text-secondary)',
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                  中文名称 *
                </label>
                <input
                  type="text"
                  required
                  value={nameZh}
                  onChange={(e) => setNameZh(e.target.value)}
                  placeholder="例如：深夜播客暖金卡"
                  className="w-full px-3 py-2 rounded-xl border text-xs"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                />
              </div>
              <div>
                <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                  英文名称
                </label>
                <input
                  type="text"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="e.g. Midnight Podcast Gold"
                  className="w-full px-3 py-2 rounded-xl border text-xs font-mono-code"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '背景色', val: bgColor, set: setBgColor },
                { label: '主色', val: primaryColor, set: setPrimaryColor },
                { label: '强调色', val: accentColor, set: setAccentColor },
              ].map((item) => (
                <label
                  key={item.label}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
                >
                  <input
                    type="color"
                    value={item.val}
                    onChange={(e) => item.set(e.target.value)}
                    className="w-5 h-5 border-0 bg-transparent cursor-pointer"
                  />
                  <div className="text-[10px]">
                    <div style={{ color: 'var(--text-muted)' }}>{item.label}</div>
                    <div className="font-mono-code" style={{ color: 'var(--text-primary)' }}>{item.val}</div>
                  </div>
                </label>
              ))}
            </div>

            <div>
              <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                视觉简介
              </label>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="一句话说明这张卡的视觉特点与适用场景"
                className="w-full px-3 py-2 rounded-xl border text-xs"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                AI Agent 执行规范
              </label>
              <textarea
                rows={3}
                value={agentConfig}
                onChange={(e) => setAgentConfig(e.target.value)}
                placeholder="写给 AI 的配色、字体、动效节奏或打光说明..."
                className="w-full px-3 py-2 rounded-xl border text-xs"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
              >
                保存并加入图鉴
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
