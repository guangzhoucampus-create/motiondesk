import React, { useEffect, useState } from 'react';
import {
  X,
  RotateCcw,
  Film,
  Image as ImageIcon,
  Copy,
  Check,
  Monitor,
  Smartphone,
  Loader2,
} from 'lucide-react';
import {
  generateVfxAgentSpec,
  generateVfxRemotionCode,
  generateVfxVideoPrompt,
  VFX_COLOR_THEMES,
  VfxBgMode,
  VfxPreset,
  VfxRenderConfig,
} from '../data/vfxPresets';
import { renderVfxFrame } from '../engine/vfxCanvasEngine';
import { VfxCanvasCard } from './VfxCanvasCard';

interface VfxExportStudioModalProps {
  preset: VfxPreset | null;
  initialBgMode?: VfxBgMode;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const VfxExportStudioModal: React.FC<VfxExportStudioModalProps> = ({
  preset,
  initialBgMode = 'original',
  onClose,
  onNotify,
}) => {
  const [aspect, setAspect] = useState<'16:9' | '9:16'>('16:9');
  const [exportDuration, setExportDuration] = useState<3 | 4 | 5>(4);
  const [replayKey, setReplayKey] = useState(0);
  const [activeTab, setActiveTab] = useState<'agent' | 'prompt' | 'code'>('agent');
  const [copied, setCopied] = useState(false);

  const [isRecording, setIsRecording] = useState(false);
  const [recordProgress, setRecordProgress] = useState(0);

  const [config, setConfig] = useState<VfxRenderConfig>({
    presetId: 'glass-3d-insight',
    headline: '',
    subline: '',
    badge: '',
    metric: '',
    primaryColor: '#E6B86A',
    accentColor: '#38BDF8',
    bgColor: '#090D16',
    bgMode: 'original',
    speed: 1,
  });

  useEffect(() => {
    if (!preset) return;
    setConfig({
      presetId: preset.id,
      headline: preset.defaultHeadline,
      subline: preset.defaultSubline,
      badge: preset.defaultBadge,
      metric: preset.defaultMetric,
      primaryColor: preset.defaultPrimary,
      accentColor: preset.defaultAccent,
      bgColor: preset.defaultBg,
      bgMode: initialBgMode,
      speed: 1,
    });
    setReplayKey((k) => k + 1);
  }, [preset, initialBgMode]);

  useEffect(() => {
    if (!preset) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isRecording) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preset, isRecording, onClose]);

  if (!preset) return null;

  const exportText =
    activeTab === 'agent'
      ? generateVfxAgentSpec(preset, config, aspect)
      : activeTab === 'prompt'
        ? generateVfxVideoPrompt(preset, config, aspect)
        : generateVfxRemotionCode(preset, config, aspect);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      setCopied(true);
      onNotify(
        activeTab === 'agent'
          ? '已复制 AI Agent 动效规范'
          : activeTab === 'prompt'
            ? '已复制 AI 视频提示词'
            : '已复制 Remotion 组件代码'
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('复制失败，请手动复制');
    }
  };

  // Real 1-click HD PNG Snapshot export (preserving transparency when bgMode === 'transparent')
  const handleExportPng = () => {
    const w = aspect === '9:16' ? 720 : 1280;
    const h = aspect === '9:16' ? 1280 : 720;
    const offscreen = document.createElement('canvas');
    offscreen.width = w;
    offscreen.height = h;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return;

    // Render at ideal settled showcase frame (t = 1.6s)
    renderVfxFrame(ctx, w, h, 1.6, config);
    const dataUrl = offscreen.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `motiondesk-${preset.id}-${aspect.replace(':', 'x')}-${config.bgMode}.png`;
    a.click();
    onNotify(`已导出高清 PNG (${w}×${h})，${config.bgMode === 'transparent' ? '自带透明通道' : '可直接拖入剪辑软件'}`);
  };

  // Real 1-click HD 60fps WebM Video Recording via Offscreen Canvas + MediaRecorder
  const handleExportWebm = () => {
    if (isRecording) return;
    if (typeof MediaRecorder === 'undefined') {
      onNotify('当前浏览器不支持 MediaRecorder 视频录制，请使用 Chrome / Edge / Safari 14+');
      return;
    }

    const w = aspect === '9:16' ? 720 : 1280;
    const h = aspect === '9:16' ? 1280 : 720;
    const offscreen = document.createElement('canvas');
    offscreen.width = w;
    offscreen.height = h;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return;

    const mimeCandidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';

    try {
      const stream = offscreen.captureStream(60);
      const recorder = new MediaRecorder(
        stream,
        mimeType
          ? { mimeType, videoBitsPerSecond: 8_000_000 }
          : { videoBitsPerSecond: 8_000_000 }
      );
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `motiondesk-${preset.id}-${aspect.replace(':', 'x')}-${config.bgMode}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        setIsRecording(false);
        setRecordProgress(0);
        onNotify(`🎬 高清视频导出完成 (${w}×${h} · ${exportDuration}s · .webm)`);
      };

      setIsRecording(true);
      setRecordProgress(0);
      recorder.start();

      const startMs = performance.now();
      const durationMs = exportDuration * 1000;

      const step = (now: number) => {
        const elapsedMs = now - startMs;
        const pct = Math.min(100, Math.round((elapsedMs / durationMs) * 100));
        setRecordProgress(pct);
        renderVfxFrame(ctx, w, h, elapsedMs / 1000, config);

        if (elapsedMs < durationMs) {
          requestAnimationFrame(step);
        } else {
          if (recorder.state !== 'inactive') recorder.stop();
        }
      };

      requestAnimationFrame(step);
    } catch {
      setIsRecording(false);
      setRecordProgress(0);
      onNotify('视频录制启动失败，请重试或改用导出高清 PNG');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={() => !isRecording && onClose()}
    >
      <div
        className="w-full max-w-6xl rounded-2xl border shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)' }}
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
              {preset.code}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold truncate" style={{ color: 'var(--text-primary)' }}>
              {preset.nameZh}
            </h3>
            <span className="hidden md:inline text-xs font-mono-code truncate" style={{ color: 'var(--text-muted)' }}>
              {preset.nameEn}
            </span>
          </div>

          <button
            onClick={() => !isRecording && onClose()}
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

        {/* Body */}
        <div className="overflow-y-auto p-5 grid lg:grid-cols-12 gap-6">
          {/* Left: Live Stage + 1-Click Video & PNG Export */}
          <div className="lg:col-span-7 space-y-4">
            {/* Stage toolbar */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="inline-flex rounded-lg p-1 border" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                <button
                  onClick={() => setAspect('16:9')}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: aspect === '16:9' ? 'var(--bg-card)' : 'transparent',
                    color: aspect === '16:9' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  }}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>16:9 横屏 (1280×720)</span>
                </button>
                <button
                  onClick={() => setAspect('9:16')}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: aspect === '9:16' ? 'var(--bg-card)' : 'transparent',
                    color: aspect === '9:16' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  }}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>9:16 竖屏 (720×1280)</span>
                </button>
              </div>

              <button
                onClick={() => setReplayKey((k) => k + 1)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                <span>从头重播</span>
              </button>
            </div>

            {/* Background Mode Switcher (Crucial for real video editors) */}
            <div
              className="rounded-xl p-2.5 border flex flex-wrap items-center justify-between gap-2"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
            >
              <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                导出背景模式（剪映/PR抠像必选）：
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'original', label: '原效果背景' },
                    { id: 'greenscreen', label: '绿幕抠像 (#00FF00)' },
                    { id: 'transparent', label: '透明通道 (透明底)' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setConfig((c) => ({ ...c, bgMode: mode.id }))}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-all"
                    style={{
                      backgroundColor:
                        config.bgMode === mode.id
                          ? mode.id === 'greenscreen'
                            ? '#16A34A'
                            : '#E6B86A'
                          : 'var(--bg-card)',
                      borderColor:
                        config.bgMode === mode.id
                          ? mode.id === 'greenscreen'
                            ? '#16A34A'
                            : '#E6B86A'
                          : 'var(--border-subtle)',
                      color:
                        config.bgMode === mode.id
                          ? mode.id === 'greenscreen'
                            ? '#FFFFFF'
                            : '#0A0C10'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Canvas Preview Stage */}
            <div
              className="rounded-2xl border p-3 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-strong)' }}
            >
              <div className={aspect === '9:16' ? 'w-[250px]' : 'w-full'}>
                <VfxCanvasCard
                  config={config}
                  aspect={aspect}
                  resolution="hd"
                  replayKey={replayKey}
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Primary Export Action Bar */}
            <div
              className="rounded-2xl p-4 border space-y-3"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-strong)' }}
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span style={{ color: 'var(--text-secondary)' }}>录制导出时长:</span>
                  {([3, 4, 5] as const).map((sec) => (
                    <button
                      key={sec}
                      onClick={() => setExportDuration(sec)}
                      className="px-2.5 py-1 rounded-lg font-mono-code font-bold border cursor-pointer"
                      style={{
                        backgroundColor: exportDuration === sec ? 'var(--accent-cyan-soft)' : 'var(--bg-card)',
                        borderColor: exportDuration === sec ? 'var(--accent-cyan)' : 'var(--border-subtle)',
                        color: exportDuration === sec ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                      }}
                    >
                      {sec}秒
                    </button>
                  ))}
                </div>

                <span className="text-[11px] font-mono-code" style={{ color: 'var(--text-muted)' }}>
                  60FPS · {aspect === '9:16' ? '720×1280' : '1280×720'} HD
                </span>
              </div>

              {isRecording && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span className="inline-flex items-center gap-1.5 text-amber-400 font-bold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      正在实时渲染录制高清 .webm 视频...
                    </span>
                    <span className="font-bold" style={{ color: 'var(--accent-cyan)' }}>
                      {recordProgress}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden bg-black/40">
                    <div
                      className="h-full transition-all duration-100 rounded-full"
                      style={{
                        width: `${recordProgress}%`,
                        background: 'linear-gradient(90deg, #E6B86A, #38BDF8)',
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-2.5">
                <button
                  onClick={handleExportWebm}
                  disabled={isRecording}
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60 transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
                >
                  <Film className="w-4 h-4" />
                  <span>{isRecording ? `录制中 ${recordProgress}%` : '🎬 一键导出高清视频 (.webm)'}</span>
                </button>

                <button
                  onClick={handleExportPng}
                  disabled={isRecording}
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 border cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--accent-cyan-soft)',
                    borderColor: 'color-mix(in srgb, var(--accent-cyan) 45%, transparent)',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>🖼️ 导出高清 PNG 帧</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Content, Colors, Speed + AI Prompt/Code Export */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className="rounded-2xl p-4 border space-y-3"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="text-xs font-mono-code font-bold" style={{ color: 'var(--accent-gold)' }}>
                CONTENT &amp; STYLE · 实时修改文案与配色
              </div>

              <div className="space-y-2.5">
                <div>
                  <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                    主标题 (Headline)
                  </label>
                  <input
                    type="text"
                    value={config.headline}
                    onChange={(e) => setConfig((c) => ({ ...c, headline: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-lg border text-xs"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                    副标题 / 正文 (Subline)
                  </label>
                  <input
                    type="text"
                    value={config.subline}
                    onChange={(e) => setConfig((c) => ({ ...c, subline: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-lg border text-xs"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                      角标 / 徽章 (Badge)
                    </label>
                    <input
                      type="text"
                      value={config.badge}
                      onChange={(e) => setConfig((c) => ({ ...c, badge: e.target.value }))}
                      className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono-code"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] mb-1" style={{ color: 'var(--text-secondary)' }}>
                      核心数值 / 关键词 (Metric)
                    </label>
                    <input
                      type="text"
                      value={config.metric}
                      onChange={(e) => setConfig((c) => ({ ...c, metric: e.target.value }))}
                      className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono-code"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
              </div>

              {/* 5 Color Theme Presets */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  一键切换配色方案：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {VFX_COLOR_THEMES.map((th) => (
                    <button
                      key={th.id}
                      onClick={() =>
                        setConfig((c) => ({
                          ...c,
                          primaryColor: th.primary,
                          accentColor: th.accent,
                          bgColor: th.bg,
                        }))
                      }
                      className="px-2 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: th.primary }} />
                      <span className="w-2.5 h-2.5 rounded-full -ml-1" style={{ backgroundColor: th.accent }} />
                      <span>{th.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Color Pickers + Speed Slider */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <label className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                  <input
                    type="color"
                    value={config.primaryColor}
                    onChange={(e) => setConfig((c) => ({ ...c, primaryColor: e.target.value }))}
                    className="w-5 h-5 border-0 bg-transparent cursor-pointer"
                  />
                  <div className="text-[10px]">
                    <div style={{ color: 'var(--text-muted)' }}>主色调</div>
                    <div className="font-mono-code" style={{ color: 'var(--text-primary)' }}>{config.primaryColor}</div>
                  </div>
                </label>

                <label className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border cursor-pointer" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                  <input
                    type="color"
                    value={config.accentColor}
                    onChange={(e) => setConfig((c) => ({ ...c, accentColor: e.target.value }))}
                    className="w-5 h-5 border-0 bg-transparent cursor-pointer"
                  />
                  <div className="text-[10px]">
                    <div style={{ color: 'var(--text-muted)' }}>强调色</div>
                    <div className="font-mono-code" style={{ color: 'var(--text-primary)' }}>{config.accentColor}</div>
                  </div>
                </label>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span style={{ color: 'var(--text-secondary)' }}>动画速度 (Speed)</span>
                  <span className="font-mono-code font-bold" style={{ color: 'var(--accent-cyan)' }}>
                    {config.speed.toFixed(1)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  value={config.speed}
                  onChange={(e) => setConfig((c) => ({ ...c, speed: parseFloat(e.target.value) }))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            {/* 3 Live Export Tabs (Agent Spec / AI Video Prompt / Remotion Code) */}
            <div
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="flex items-center justify-between gap-2 px-3 py-2 border-b flex-wrap"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-1">
                  {[
                    { id: 'agent' as const, label: 'Agent 配方' },
                    { id: 'prompt' as const, label: 'AI 提示词' },
                    { id: 'code' as const, label: 'Remotion 代码' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className="px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer"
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
                  onClick={handleCopyText}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  style={{ backgroundColor: 'var(--accent-cyan-soft)', color: 'var(--accent-cyan)' }}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? '已复制' : '复制'}</span>
                </button>
              </div>

              <pre
                className="p-3 text-[11px] font-mono-code leading-relaxed overflow-x-auto max-h-44 whitespace-pre-wrap"
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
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
