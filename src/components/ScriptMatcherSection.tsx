import React, { useMemo, useState } from 'react';
import { FileText, Wand2, Copy, Download, Sparkles } from 'lucide-react';
import { AtlasCard, BeatType, ScriptBeat } from '../types';
import { SAMPLE_SCRIPTS } from '../data/presetsAndSamples';
import { exportStoryboardMarkdown, matchScriptToBeats } from '../utils/scriptMatcher';

interface ScriptMatcherSectionProps {
  allCards: AtlasCard[];
  styles: AtlasCard[];
  motions: AtlasCard[];
  lighting: AtlasCard[];
  onPreviewCombo: (styleId: string, motionId: string, lightingId: string) => void;
  onNotify: (msg: string) => void;
}

const BEAT_COLORS: Record<BeatType, { bg: string; color: string }> = {
  '开头钩子': { bg: 'rgba(239,68,68,0.16)', color: '#F87171' },
  '核心观点': { bg: 'rgba(56,189,248,0.16)', color: '#38BDF8' },
  '数据对比': { bg: 'rgba(52,211,153,0.16)', color: '#34D399' },
  '金句强调': { bg: 'rgba(230,184,106,0.18)', color: '#E6B86A' },
  '章节转场': { bg: 'rgba(192,132,252,0.16)', color: '#C084FC' },
  '结尾行动号召': { bg: 'rgba(251,146,60,0.16)', color: '#FB923C' },
};

export const ScriptMatcherSection: React.FC<ScriptMatcherSectionProps> = ({
  allCards,
  styles,
  motions,
  lighting,
  onPreviewCombo,
  onNotify,
}) => {
  const [scriptText, setScriptText] = useState(SAMPLE_SCRIPTS.narration.content);
  const [beats, setBeats] = useState<ScriptBeat[]>(() =>
    matchScriptToBeats(SAMPLE_SCRIPTS.narration.content)
  );

  const handleAnalyze = (source?: string) => {
    const target = source !== undefined ? source : scriptText;
    const matched = matchScriptToBeats(target);
    setBeats(matched);
    onNotify(`已智能拆解 ${matched.length} 个包装节奏分镜`);
  };

  const updateBeatCard = (
    beatId: string,
    field: 'styleId' | 'motionId' | 'lightingId',
    val: string
  ) => {
    setBeats((prev) => prev.map((b) => (b.id === beatId ? { ...b, [field]: val } : b)));
  };

  const markdownStoryboard = useMemo(
    () => exportStoryboardMarkdown(beats, allCards),
    [beats, allCards]
  );

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownStoryboard);
      onNotify('已复制整集视频包装分镜表 (Markdown)');
    } catch {
      onNotify('复制失败，请检查剪贴板权限');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(beats, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'motiondesk-storyboard.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('已导出分镜表 JSON (motiondesk-storyboard.json)');
  };

  return (
    <section id="script-matcher" className="py-14 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono-code tracking-widest uppercase mb-1" style={{ color: 'var(--accent-gold)' }}>
              MODULE 04 · SCRIPT & SRT SMART MATCHER
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              口播脚本 / SRT 智能配卡器
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              粘贴口播稿或 SRT 字幕，自动识别开头钩子、数据对比、金句强调与章节转场，从 90 张图鉴中智能匹配三库分镜方案。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCopyMarkdown}
              className="px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: '#E6B86A', color: '#0A0C10' }}
            >
              <Copy className="w-3.5 h-3.5" />
              <span>复制分镜表 (Markdown)</span>
            </button>
            <button
              onClick={handleDownloadJson}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
              <span>导出分镜 JSON</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Script Input */}
          <div
            className="lg:col-span-5 rounded-2xl border p-4 space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <FileText className="w-4 h-4" style={{ color: 'var(--accent-gold)' }} />
                输入口播文案或 SRT 字幕
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setScriptText(SAMPLE_SCRIPTS.narration.content);
                    handleAnalyze(SAMPLE_SCRIPTS.narration.content);
                  }}
                  className="text-[11px] px-2 py-1 rounded-lg border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  AI 科普口播样例
                </button>
                <button
                  onClick={() => {
                    setScriptText(SAMPLE_SCRIPTS.srt.content);
                    handleAnalyze(SAMPLE_SCRIPTS.srt.content);
                  }}
                  className="text-[11px] px-2 py-1 rounded-lg border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  SRT 字幕样例
                </button>
              </div>
            </div>

            <textarea
              rows={12}
              value={scriptText}
              onChange={(e) => setScriptText(e.target.value)}
              placeholder="在此粘贴你的逐字口播稿（按段落换行）或标准 .srt 字幕内容..."
              className="w-full rounded-xl border p-3 text-xs leading-relaxed font-mono-code focus:outline-none resize-y"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />

            <button
              onClick={() => handleAnalyze()}
              className="w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-cyan-soft)',
                color: 'var(--accent-cyan)',
                border: '1px solid color-mix(in srgb, var(--accent-cyan) 40%, transparent)',
              }}
            >
              <Wand2 className="w-4 h-4" />
              <span>智能拆解并重新匹配 90+ 动效卡</span>
            </button>
          </div>

          {/* Right: Generated Beat Storyboard */}
          <div className="lg:col-span-7 space-y-3">
            {beats.map((beat) => {
              const badge = BEAT_COLORS[beat.beatType];
              return (
                <div
                  key={beat.id}
                  className="rounded-2xl border p-4 space-y-3"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-code font-bold" style={{ color: 'var(--text-muted)' }}>
                        #{String(beat.index).padStart(2, '0')}
                      </span>
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md"
                        style={{ backgroundColor: badge.bg, color: badge.color }}
                      >
                        {beat.beatType}
                      </span>
                      <span className="text-[11px] font-mono-code" style={{ color: 'var(--text-muted)' }}>
                        {beat.timecode}
                      </span>
                    </div>

                    <button
                      onClick={() => onPreviewCombo(beat.styleId, beat.motionId, beat.lightingId)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-gold-soft)',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>送入混搭台预览</span>
                    </button>
                  </div>

                  <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {beat.text}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    匹配逻辑：{beat.reason}
                  </p>

                  {/* Inline Card Swappers */}
                  <div className="grid sm:grid-cols-3 gap-2 pt-1">
                    <select
                      value={beat.styleId}
                      onChange={(e) => updateBeatCard(beat.id, 'styleId', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                      title="切换该分镜风格卡"
                    >
                      {styles.map((s) => (
                        <option key={s.id} value={s.id}>
                          风格: {s.nameZh}
                        </option>
                      ))}
                    </select>

                    <select
                      value={beat.motionId}
                      onChange={(e) => updateBeatCard(beat.id, 'motionId', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                      title="切换该分镜动效卡"
                    >
                      {motions.map((m) => (
                        <option key={m.id} value={m.id}>
                          动效: {m.nameZh}
                        </option>
                      ))}
                    </select>

                    <select
                      value={beat.lightingId}
                      onChange={(e) => updateBeatCard(beat.id, 'lightingId', e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                      title="切换该分镜光影卡"
                    >
                      {lighting.map((l) => (
                        <option key={l.id} value={l.id}>
                          光影: {l.nameZh}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
