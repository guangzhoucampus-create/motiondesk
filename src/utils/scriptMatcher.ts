import { AtlasCard, BeatType, ScriptBeat } from '../types';

interface RawSegment {
  timecode: string;
  text: string;
}

export function parseScriptOrSrt(input: string): RawSegment[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  // Detect SRT format (contains --> timestamps)
  if (/\d{2}:\d{2}:\d{2}[,.]\d{3}\s*-->\s*\d{2}:\d{2}:\d{2}[,.]\d{3}/.test(trimmed)) {
    const blocks = trimmed.split(/\r?\n\s*\r?\n/);
    const segments: RawSegment[] = [];
    for (const block of blocks) {
      const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const timeIdx = lines.findIndex((l) => l.includes('-->'));
      if (timeIdx !== -1) {
        const tc = lines[timeIdx].replace(/,\d{3}/g, '').replace(/\.\d{3}/g, '');
        const text = lines.slice(timeIdx + 1).join(' ').trim();
        if (text) segments.push({ timecode: tc, text });
      }
    }
    if (segments.length > 0) return segments;
  }

  // Plain narration script: split by blank lines or single lines
  const lines = trimmed
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  let currentSec = 0;
  return lines.map((text) => {
    const duration = Math.max(4, Math.min(12, Math.round(text.length / 4.5)));
    const start = formatSec(currentSec);
    currentSec += duration;
    const end = formatSec(currentSec);
    return { timecode: `${start} --> ${end}`, text };
  });
}

function formatSec(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function classifyBeat(
  text: string,
  index: number,
  total: number
): { beatType: BeatType; reason: string; styleId: string; motionId: string; lightingId: string } {
  const hasNumbers = /\d+%|\d+\.\d+|\d+\s*(倍|万|亿|条|个|秒|分钟|元)|对比|数据|提升|增长/.test(text);
  const isChapter = /第[一二三四五六七八九十\d]+[部分章节点步]|接下来|下一章|下面我们|进入第/.test(text);
  const isQuote = /记住|秘诀|本质|核心|只有|一句话|「|」|真正/.test(text);
  const isCTA = /关注|收藏|点赞|评论区|打开|现在就|下期|一键三连|订阅/.test(text);

  if (index === 0) {
    return {
      beatType: '开头钩子',
      reason: '开篇反问/强痛点，需在 3 秒内用高反差大字与强动效锁死注意力',
      styleId: 'style-025',
      motionId: 'motion-039',
      lightingId: 'lighting-076'
    };
  }

  if (index === total - 1 && isCTA) {
    return {
      beatType: '结尾行动号召',
      reason: '结尾引导互动与收藏，用灵动胶囊/弹入卡片配温和追光促进转化',
      styleId: 'style-017',
      motionId: 'motion-066',
      lightingId: 'lighting-090'
    };
  }

  if (hasNumbers) {
    return {
      beatType: '数据对比',
      reason: '检测到具体数值/增幅/对比信息，匹配数字滚动或分屏对比强化说服力',
      styleId: 'style-016',
      motionId: 'motion-040',
      lightingId: 'lighting-087'
    };
  }

  if (isChapter) {
    return {
      beatType: '章节转场',
      reason: '段落结构切换信号，使用幕布擦除或分章节标题清晰重置观众节奏',
      styleId: 'style-004',
      motionId: 'motion-064',
      lightingId: 'lighting-079'
    };
  }

  if (isQuote) {
    return {
      beatType: '金句强调',
      reason: '提炼型金句观点，采用暖纸挂签 + 荧光笔划重点增强记忆与截图分享欲',
      styleId: 'style-001',
      motionId: 'motion-052',
      lightingId: 'lighting-088'
    };
  }

  if (isCTA) {
    return {
      beatType: '结尾行动号召',
      reason: '含明确行动引导词，突出互动标签与轻弹性视觉反馈',
      styleId: 'style-011',
      motionId: 'motion-037',
      lightingId: 'lighting-073'
    };
  }

  return {
    beatType: '核心观点',
    reason: '逻辑论述与概念拆解段落，采用干净信息卡片 + 遮罩揭幕保持清晰易读',
    styleId: 'style-017',
    motionId: 'motion-042',
    lightingId: 'lighting-080'
  };
}

export function matchScriptToBeats(input: string): ScriptBeat[] {
  const segments = parseScriptOrSrt(input);
  return segments.map((seg, idx) => {
    const matched = classifyBeat(seg.text, idx, segments.length);
    return {
      id: `beat-${idx + 1}`,
      index: idx + 1,
      timecode: seg.timecode,
      text: seg.text,
      ...matched
    };
  });
}

export function exportStoryboardMarkdown(beats: ScriptBeat[], allCards: AtlasCard[]): string {
  const byId = new Map(allCards.map((c) => [c.id, c]));
  const lines = [
    '# MotionDesk 整集视频包装分镜表',
    '',
    `共 ${beats.length} 个节奏分镜 · 由 MotionDesk 口播/SRT 智能配卡器自动生成`,
    '',
    '| # | 时间码 | 节奏类型 | 口播文案 | 风格卡 | 动效卡 | 光影卡 |',
    '|---|--------|----------|----------|--------|--------|--------|'
  ];

  for (const b of beats) {
    const st = byId.get(b.styleId);
    const mo = byId.get(b.motionId);
    const li = byId.get(b.lightingId);
    const safeText = b.text.replace(/\|/g, '/');
    lines.push(
      `| ${String(b.index).padStart(2, '0')} | ${b.timecode} | ${b.beatType} | ${safeText} | ${st ? `${st.code} ${st.nameZh}` : b.styleId} | ${mo ? `${mo.code} ${mo.nameZh}` : b.motionId} | ${li ? `${li.code} ${li.nameZh}` : b.lightingId} |`
    );
  }

  lines.push('', '## 分镜执行细则');
  for (const b of beats) {
    const st = byId.get(b.styleId);
    const mo = byId.get(b.motionId);
    const li = byId.get(b.lightingId);
    lines.push(
      '',
      `### 分镜 ${String(b.index).padStart(2, '0')} [${b.beatType}] (${b.timecode})`,
      `- **文案**: ${b.text}`,
      `- **风格**: ${st?.nameZh} — ${st?.agentConfig || ''}`,
      `- **动效**: ${mo?.nameZh} — ${mo?.agentConfig || ''}`,
      `- **光影**: ${li?.nameZh} — ${li?.agentConfig || ''}`
    );
  }

  return lines.join('\n');
}
