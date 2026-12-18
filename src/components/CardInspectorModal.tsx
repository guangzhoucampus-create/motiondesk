import React, { useEffect, useState } from 'react';
import {
  X,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  Star,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { AtlasCard, InspectorParams } from '../types';
import {
  EASING_PRESETS,
  generateAgentSpec,
  generateRemotionCode,
  generateVideoPrompt,
  getEasingById,
} from '../data/presetsAndSamples';
import { LiveCardPreview } from './LiveCardPreview';
import { BezierCurveVisualizer } from './BezierCurveVisualizer';

interface CardInspectorModalProps {
  card: AtlasCard | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onSendToMix: (card: AtlasCard) => void;
  onCopySuccess: (msg: string) => void;
}

export const CardInspectorModal: React.FC<CardInspectorModalProps> = ({
  card,
  isFavorite,
  onClose,
  onToggleFavorite,
  onSendToMix,
  onCopySuccess,
}) => {
  const [params, setParams] = useState<InspectorParams>({
    headline: '',
    subline: '',
    bgColor: '#0A0C10',
    primaryColor: '#E6B86A',
    accentColor: '#38BDF8',
    duration: 0.75,
    easingId: 'elastic-overshoot',
    aspect: '16:9',
  });
  const [activeTab, setActiveTab] = useState<'agent' | 'prompt' | 'code'>('agent');
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!card) return;
    setParams({
      headline: card.nameZh,
      subline: `${card.code} · ${card.nameEn}`,
      bgColor: card.palette[0],
      primaryColor: card.palette[2],
      accentColor: card.palette[3],
      duration: card.defaultDuration || 0.75,
      easingId: card.defaultEasingId || 'elastic-overshoot',
      aspect: '16:9',
    });
    setReplayKey((k) => k + 1);
  }, [card]);

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, onClose]);

  if (!card) return null;

  const activeEasing = getEasingById(params.easingId);

  const exportText =
    activeTab === 'agent'
      ? generateAgentSpec(card, params)
      : activeTab === 'prompt'
        ? generateVideoPrompt(card, params)
        : generateRemotionCode(card, params);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      setCopied(true);
      onCopySuccess(
        activeTab === 'agent'
          ? '已复制 AI Agent 配方 (Markdown)'
          : activeTab === 'prompt'
            ? '已复制 AI 视频提示词'
            : '已复制 Remotion / Framer 组件代码'
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onCopySuccess('复制失败，请手动选中文本复制');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-2xl border shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="text-xs font-mono-code font-bold px-2 py-0.5 rounded"
              style={{ backgroundColor: 'var(--accent-gold-soft)', color: 'var(--accent-gold)' }}
            >
              {card.code}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold truncate" style={{ color: 'var(--text-primary)' }}>
              {card.nameZh}
            </h3>
            <span className="hidden sm:inline text-xs font-mono-code truncate" style={{ color: 'var(--text-muted)' }}>
              {card.nameEn}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(card.id)}
              className="p-2 rounded-lg border cursor-pointer"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}
              title={isFavorite ? '取消收藏' : '收藏卡片'}
            >
              <Star
                className="w-4 h-4"
                fill={isFavorite ? '#E6B86A' : 'none'}
                color={isFavorite ? '#E6B86A' : 'var(--text-secondary)'}
              />
            </button>
            <button
              onClick={() => {
                onSendToMix(card);
                onClose();
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-cyan-soft)',
                color: 'var(--accent-cyan)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">送入混搭台</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg border cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-5 grid lg:grid-cols-12 gap-6">
          {/* Left: Live Stage + Bezier Curve */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-lg p-1 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                <button
                  onClick={() => setParams((p) => ({ ...p, aspect: '16:9' }))}
                  className="px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: params.aspect === '16:9' ? 'var(--bg-card)' : 'transparent',
                    color: params.aspect === '16:9' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  }}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>16:9 横屏</span>
                </button>
                <button
                  onClick={() => setParams((p) => ({ ...p, aspect: '9:16' }))}
                  className="px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: params.aspect === '9:16' ? 'var(--bg-card)' : 'transparent',
                    color: params.aspect === '9:16' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  }}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>9:16 竖屏</span>
                </button>
              </div>

              <button
                onClick={() => setReplayKey((k) => k + 1)}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                <span>播放 / 重播</span>
              </button>
            </div>

            <div
              className="rounded-xl overflow-hidden border flex items-center justify-center p-3"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className={params.aspect === '9:16' ? 'w-[215px]' : 'w-full'}>
                <LiveCardPreview
                  card={card}
                  headline={params.headline}
                  subline={params.subline}
                  bgColor={params.bgColor}
                  primaryColor={params.primaryColor}
                  accentColor={params.accentColor}
                  duration={params.duration}
                  easingId={params.easingId}
                  aspect={params.aspect}
                  replayKey={replayKey}
                />
              </div>
            </div>

            {/* Live Cubic Bezier Curve Visualizer */}
            <BezierCurveVisualizer easing={activeEasing} duration={params.duration} replayKey={replayKey} />
          </div>

          {/* Right: Live Controls + 3 Dynamic Export Tabs */}
          <div className="lg:col-span-6 space-y-4">
            {/* Parameter Controls */}
            <div
              className="rounded-xl p-4 border space-y-3"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-mono-code font-semibold" style={{ color: 'var(--accent-gold)' }}>
                REAL-TIME PARAMETERS · 实时调参
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                    主标题文案
                  </label>
                  <input
                    type="text"
                    value={params.headline}
                    onChange={(e) => setParams((p) => ({ ...p, headline: e.target.value }))}
                    className="w-full px-2.5 py-1.5 rounded-lg border text-xs"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                    副标题 / 角标
                  </label>
                  <input
                    type="text"
                    value={params.subline}
                    onChange={(e) => setParams((p) => ({ ...p, subline: e.target.value }))}
                    className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono-code"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              {/* Colors */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'bgColor' as const, label: '背景色' },
                  { key: 'primaryColor' as const, label: '主文字色' },
                  { key: 'accentColor' as const, label: '强调色' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                  >
                    <input
                      type="color"
                      value={params[item.key]}
                      onChange={(e) => setParams((p) => ({ ...p, [item.key]: e.target.value }))}
                      className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {item.label}
                      </div>
                      <div className="text-[10px] font-mono-code truncate" style={{ color: 'var(--text-primary)' }}>
                        {params[item.key]}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              {/* Duration Slider */}
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span style={{ color: 'var(--text-secondary)' }}>动画时长 Duration</span>
                  <span className="font-mono-code font-semibold" style={{ color: 'var(--accent-cyan)' }}>
                    {params.duration.toFixed(2)}s
                  </span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={2.0}
                  step={0.05}
                  value={params.duration}
                  onChange={(e) => setParams((p) => ({ ...p, duration: parseFloat(e.target.value) }))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* Easing Selector */}
              <div>
                <div className="text-[11px] mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  贝塞尔缓动曲线 Easing
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {EASING_PRESETS.map((preset) => {
                    const active = params.easingId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => {
                          setParams((p) => ({ ...p, easingId: preset.id }));
                          setReplayKey((k) => k + 1);
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-gold-soft)' : 'var(--bg-card)',
                          borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                          color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                        }}
                      >
                        {preset.nameZh}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3 Dynamic Export Tabs */}
            <div
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className="flex items-center justify-between gap-2 px-3 py-2 border-b flex-wrap"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-1">
                  {[
                    { id: 'agent' as const, label: 'AI Agent 配方 (MD)' },
                    { id: 'prompt' as const, label: 'AI 视频提示词' },
                    { id: 'code' as const, label: 'Remotion / Framer 代码' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: activeTab === t.id ? '#E6B86A' : 'transparent',
                        color: activeTab === t.id ? '#0A0C10' : 'var(--text-secondary)',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-cyan-soft)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? '已复制' : '一键复制'}</span>
                </button>
              </div>

              <pre
                className="p-3.5 text-[11px] font-mono-code leading-relaxed overflow-x-auto max-h-56 whitespace-pre-wrap"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                }}
              >
                {exportText}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
