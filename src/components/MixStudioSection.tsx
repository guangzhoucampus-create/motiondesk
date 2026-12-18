import React, { useState } from 'react';
import {
  Shuffle,
  Copy,
  BookmarkPlus,
  RotateCcw,
  Monitor,
  Smartphone,
  Sparkles,
  Check,
} from 'lucide-react';
import { AtlasCard, MixRecipe } from '../types';
import { generateMixMasterSpec, VIRAL_MIX_PRESETS } from '../data/presetsAndSamples';
import { LiveCardPreview } from './LiveCardPreview';

interface MixStudioSectionProps {
  styles: AtlasCard[];
  motions: AtlasCard[];
  lighting: AtlasCard[];
  selectedStyleId: string;
  selectedMotionId: string;
  selectedLightingId: string;
  onChangeStyle: (id: string) => void;
  onChangeMotion: (id: string) => void;
  onChangeLighting: (id: string) => void;
  onSaveMix: (recipe: MixRecipe) => void;
  onNotify: (msg: string) => void;
}

export const MixStudioSection: React.FC<MixStudioSectionProps> = ({
  styles,
  motions,
  lighting,
  selectedStyleId,
  selectedMotionId,
  selectedLightingId,
  onChangeStyle,
  onChangeMotion,
  onChangeLighting,
  onSaveMix,
  onNotify,
}) => {
  const [headline, setHeadline] = useState('把动作和风格解耦，混搭个人视觉指纹');
  const [subline, setSubline] = useState('MOTIONDESK · PERSONAL FINGERPRINT SPEC');
  const [aspect, setAspect] = useState<'16:9' | '9:16'>('16:9');
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeStyle = styles.find((c) => c.id === selectedStyleId) || styles[0];
  const activeMotion = motions.find((c) => c.id === selectedMotionId) || motions[0];
  const activeLighting = lighting.find((c) => c.id === selectedLightingId) || lighting[0];

  const handleRandomMix = () => {
    const s = styles[Math.floor(Math.random() * styles.length)];
    const m = motions[Math.floor(Math.random() * motions.length)];
    const l = lighting[Math.floor(Math.random() * lighting.length)];
    onChangeStyle(s.id);
    onChangeMotion(m.id);
    onChangeLighting(l.id);
    setReplayKey((k) => k + 1);
    onNotify(`🎲 随机灵感：${s.nameZh} × ${m.nameZh} × ${l.nameZh}`);
  };

  const handleCopyMasterSpec = async () => {
    const spec = generateMixMasterSpec(
      activeStyle,
      activeMotion,
      activeLighting,
      headline,
      subline,
      aspect
    );
    try {
      await navigator.clipboard.writeText(spec);
      setCopied(true);
      onNotify('已复制整套「个人指纹」总控规范 (Markdown)');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('复制失败，请检查剪贴板权限');
    }
  };

  const handleSaveToVault = () => {
    const recipe: MixRecipe = {
      id: `mix-${Date.now()}`,
      name: `${activeStyle.nameZh} × ${activeMotion.nameZh}`,
      styleId: activeStyle.id,
      motionId: activeMotion.id,
      lightingId: activeLighting.id,
      headline,
      subline,
      createdAt: new Date().toLocaleDateString('zh-CN'),
    };
    onSaveMix(recipe);
  };

  return (
    <section id="mix-studio" className="py-14 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code tracking-widest uppercase mb-1" style={{ color: 'var(--accent-cyan)' }}>
              MODULE 03 · 3-LAYER REALTIME MIX STUDIO
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              「风格 × 动效 × 光影」实时混搭合成台
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              从三座图鉴各挑 1 张卡实时叠加渲染，一键导出整套「个人视觉指纹」总控规范喂给 AI 批量出片。
            </p>
          </div>

          <button
            onClick={handleRandomMix}
            className="px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 shadow-lg cursor-pointer transition-transform hover:-translate-y-0.5 self-start md:self-auto"
            style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
          >
            <Shuffle className="w-4 h-4" />
            <span>🎲 随机灵感混搭</span>
          </button>
        </div>

        {/* 4 Viral Presets */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {VIRAL_MIX_PRESETS.map((preset) => {
            const isActive =
              selectedStyleId === preset.styleId &&
              selectedMotionId === preset.motionId &&
              selectedLightingId === preset.lightingId;
            return (
              <button
                key={preset.id}
                onClick={() => {
                  onChangeStyle(preset.styleId);
                  onChangeMotion(preset.motionId);
                  onChangeLighting(preset.lightingId);
                  setHeadline(preset.headline);
                  setSubline(preset.subline);
                  setReplayKey((k) => k + 1);
                }}
                className="text-left p-3.5 rounded-xl border transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--accent-gold-soft)' : 'var(--bg-card)',
                  borderColor: isActive ? 'var(--accent-gold)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="text-[10px] font-mono-code px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--accent-cyan-soft)', color: 'var(--accent-cyan)' }}
                  >
                    {preset.badge}
                  </span>
                  <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                </div>
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {preset.name}
                </div>
                <p className="text-[11px] mt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Studio Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: 3-Layer Selectors & Copy Inputs */}
          <div
            className="lg:col-span-5 rounded-2xl border p-5 space-y-4"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="space-y-3">
              <div>
                <label className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span style={{ color: 'var(--accent-gold)' }}>LAYER 01 · STYLE 风格层</span>
                  <span className="font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {activeStyle.code}
                  </span>
                </label>
                <select
                  value={activeStyle.id}
                  onChange={(e) => {
                    onChangeStyle(e.target.value);
                    setReplayKey((k) => k + 1);
                  }}
                  className="w-full px-3 py-2 rounded-xl border text-xs"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {styles.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.nameZh} ({s.subCategory})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span style={{ color: 'var(--accent-cyan)' }}>LAYER 02 · MOTION 动效运镜层</span>
                  <span className="font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {activeMotion.code}
                  </span>
                </label>
                <select
                  value={activeMotion.id}
                  onChange={(e) => {
                    onChangeMotion(e.target.value);
                    setReplayKey((k) => k + 1);
                  }}
                  className="w-full px-3 py-2 rounded-xl border text-xs"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {motions.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} · {m.nameZh} ({m.subCategory})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-purple-400">LAYER 03 · LIGHTING 光影氛围层</span>
                  <span className="font-mono-code text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {activeLighting.code}
                  </span>
                </label>
                <select
                  value={activeLighting.id}
                  onChange={(e) => {
                    onChangeLighting(e.target.value);
                    setReplayKey((k) => k + 1);
                  }}
                  className="w-full px-3 py-2 rounded-xl border text-xs"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {lighting.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.code} · {l.nameZh} ({l.subCategory})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                  合成画面主标题
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border text-xs"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
              <div>
                <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                  副标题 / 英文角标
                </label>
                <input
                  type="text"
                  value={subline}
                  onChange={(e) => setSubline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border text-xs font-mono-code"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={handleCopyMasterSpec}
                className="py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '已复制总控规范' : '复制「个人指纹」规范'}</span>
              </button>
              <button
                onClick={handleSaveToVault}
                className="py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 border cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-cyan-soft)',
                  borderColor: 'color-mix(in srgb, var(--accent-cyan) 40%, transparent)',
                  color: 'var(--accent-cyan)',
                }}
              >
                <BookmarkPlus className="w-4 h-4" />
                <span>保存到我的指纹库</span>
              </button>
            </div>
          </div>

          {/* Right: Live Composite Stage */}
          <div
            className="lg:col-span-7 rounded-2xl border p-4 space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-xs font-mono-code">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                <span style={{ color: 'var(--text-primary)' }}>
                  {activeStyle.code} × {activeMotion.code} × {activeLighting.code}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg p-0.5 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                  <button
                    onClick={() => setAspect('16:9')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: aspect === '16:9' ? 'var(--bg-card)' : 'transparent',
                      color: aspect === '16:9' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    }}
                  >
                    <Monitor className="w-3 h-3" />
                    <span>16:9</span>
                  </button>
                  <button
                    onClick={() => setAspect('9:16')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: aspect === '9:16' ? 'var(--bg-card)' : 'transparent',
                      color: aspect === '9:16' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                    }}
                  >
                    <Smartphone className="w-3 h-3" />
                    <span>9:16</span>
                  </button>
                </div>

                <button
                  onClick={() => setReplayKey((k) => k + 1)}
                  className="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <RotateCcw className="w-3 h-3" style={{ color: 'var(--accent-gold)' }} />
                  <span>重播</span>
                </button>
              </div>
            </div>

            <div
              className="rounded-xl overflow-hidden border flex items-center justify-center p-3"
              style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-subtle)' }}
            >
              <div className={aspect === '9:16' ? 'w-[240px]' : 'w-full'}>
                <LiveCardPreview
                  styleCard={activeStyle}
                  motionCard={activeMotion}
                  lightingCard={activeLighting}
                  headline={headline}
                  subline={subline}
                  aspect={aspect}
                  replayKey={replayKey}
                />
              </div>
            </div>

            {/* Active Recipe Breakdown Bar */}
            <div className="grid sm:grid-cols-3 gap-2.5 text-[11px]">
              <div className="rounded-xl p-2.5 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                <div className="font-mono-code text-[10px]" style={{ color: 'var(--accent-gold)' }}>
                  STYLE · {activeStyle.code}
                </div>
                <div className="font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {activeStyle.nameZh}
                </div>
                <div className="text-[10px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                  {activeStyle.typography || activeStyle.subCategory}
                </div>
              </div>
              <div className="rounded-xl p-2.5 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                <div className="font-mono-code text-[10px]" style={{ color: 'var(--accent-cyan)' }}>
                  MOTION · {activeMotion.code}
                </div>
                <div className="font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {activeMotion.nameZh}
                </div>
                <div className="text-[10px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                  时长 {(activeMotion.defaultDuration || 0.75).toFixed(2)}s · {activeMotion.subCategory}
                </div>
              </div>
              <div className="rounded-xl p-2.5 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                <div className="font-mono-code text-[10px] text-purple-400">
                  LIGHTING · {activeLighting.code}
                </div>
                <div className="font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {activeLighting.nameZh}
                </div>
                <div className="text-[10px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                  {activeLighting.subCategory}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
