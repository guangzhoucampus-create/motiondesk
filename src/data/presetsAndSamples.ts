import { AtlasCard, EasingPreset, InspectorParams } from '../types';

export const EASING_PRESETS: EasingPreset[] = [
  {
    id: 'elastic-overshoot',
    nameZh: '弹性过冲',
    nameEn: 'Elastic Overshoot',
    bezier: [0.34, 1.56, 0.64, 1],
    css: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    description: '轻快弹跳并略微过冲回弹，最适合卡片弹入、贴纸与网感包装'
  },
  {
    id: 'smooth-decel',
    nameZh: '丝滑减速',
    nameEn: 'Smooth Decel',
    bezier: [0.16, 1, 0.3, 1],
    css: 'cubic-bezier(0.16, 1, 0.3, 1)',
    description: '苹果级极速启动与超长丝滑刹停，适合遮罩揭幕与高级片头'
  },
  {
    id: 'snappy-cut',
    nameZh: '利落快切',
    nameEn: 'Snappy Cut',
    bezier: [0.77, 0, 0.175, 1],
    css: 'cubic-bezier(0.77, 0, 0.175, 1)',
    description: '两头紧中间猛的强节奏加速，适合分屏滑切、甩镜与卡点转场'
  },
  {
    id: 'linear-steady',
    nameZh: '线性匀速',
    nameEn: 'Linear Steady',
    bezier: [0.0, 0.0, 1.0, 1.0],
    css: 'cubic-bezier(0, 0, 1, 1)',
    description: '恒定速率推进，适合进度条、打字机、跑马灯与轨道循环'
  },
  {
    id: 'cinema-drift',
    nameZh: '电影缓推',
    nameEn: 'Cinema Drift',
    bezier: [0.42, 0, 0.2, 1],
    css: 'cubic-bezier(0.42, 0, 0.2, 1)',
    description: '从容优雅的电影镜头推拉曲线，适合希区柯克变焦与虚实拉焦'
  }
];

export interface ViralMixPreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  styleId: string;
  motionId: string;
  lightingId: string;
  headline: string;
  subline: string;
}

export const VIRAL_MIX_PRESETS: ViralMixPreset[] = [
  {
    id: 'mix-preset-1',
    name: '知识区爆款 · 暖纸书房风',
    badge: '口播科普首选',
    description: '暖纸钢笔挂签 + 荧光笔划重点 + 暖纸肌理光，人文温度与清晰重点兼得',
    styleId: 'style-001',
    motionId: 'motion-052',
    lightingId: 'lighting-088',
    headline: '拉开差距的不是工具，是视觉资产库',
    subline: 'STYLE × MOTION × LIGHTING DECOUPLED WORKFLOW'
  },
  {
    id: 'mix-preset-2',
    name: 'AI 硬核发布 · 剪辑室旗舰',
    badge: '科技博主标配',
    description: '暗黑剪辑室 + 遮罩揭幕 + 变形宽银幕拉丝光斑，一秒拉满发布会质感',
    styleId: 'style-017',
    motionId: 'motion-042',
    lightingId: 'lighting-076',
    headline: 'MotionDesk 实时合成引擎',
    subline: '60FPS PROCEDURAL VIDEO PACKAGING STUDIO'
  },
  {
    id: 'mix-preset-3',
    name: '商业财经拆解 · 机密档案',
    badge: '深度叙事高完播',
    description: '卷宗档案卡 + 印章砸落 + 胶片颗粒与红晕，强张力揭秘叙事',
    styleId: 'style-005',
    motionId: 'motion-051',
    lightingId: 'lighting-078',
    headline: '增长背后的真正杠杆',
    subline: 'CASE #042 · CONFIDENTIAL BREAKDOWN'
  },
  {
    id: 'mix-preset-4',
    name: '赛博高燃转折 · 故障霓虹',
    badge: '3秒开头强钩子',
    description: '赛博霓虹终端 + 动能排字 + 双色霓虹辉光，瞬间抓住刷屏注意力',
    styleId: 'style-009',
    motionId: 'motion-039',
    lightingId: 'lighting-077',
    headline: '3 秒锁死观众注意力',
    subline: 'HIGH-RETENTION KINETIC HOOK SYSTEM'
  }
];

export const SAMPLE_SCRIPTS: Record<'narration' | 'srt', { title: string; content: string }> = {
  narration: {
    title: 'AI 科普口播稿样例',
    content: `同样是用 AI 做视频，为什么有人的成片一眼就像百万博主，而你的却总觉得廉价？

其实核心差距根本不在模型，而在于你有没有把视频包装拆成三套独立资产：风格库、动效库和光影库。

我们实测对比了 120 条高完播知识区视频，发现前 3 秒留存率直接提升了 68%，平均完播率比纯口播高出 2.4 倍。

记住这句话：动作和风格彻底分离，才能自由混搭出属于你的「个人视觉指纹」。

接下来进入第二部分：怎么用三张卡片，在 30 秒内生成一整套 AI 可直接执行的包装规范？

现在就打开 MotionDesk，收藏你的第一组视觉指纹配方，评论区告诉我你最喜欢的风格组合！`
  },
  srt: {
    title: 'SRT 字幕文件样例',
    content: `1
00:00:00,000 --> 00:00:04,200
90% 的创作者做视频包装，其实第一步就走错了！

2
00:00:04,300 --> 00:00:10,500
他们总想找一个万能模板套到底，结果画面毫无辨识度。

3
00:00:10,600 --> 00:00:16,800
对比数据显示，建立专属视觉图鉴的频道，粉丝记住率提升了 320%，复看率增长 45%。

4
00:00:16,900 --> 00:00:22,400
真正的秘诀只有六个字：解耦、复用、混搭。

5
00:00:22,500 --> 00:00:28,000
下一章我们直接实操：如何把口播稿一键变成导演级包装分镜表。

6
00:00:28,100 --> 00:00:34,000
点个收藏把这套工作台存下来，下期带你用 Remotion 自动批量出片！`
  }
};

export function getEasingById(id?: string): EasingPreset {
  return EASING_PRESETS.find((e) => e.id === id) || EASING_PRESETS[0];
}

export function generateAgentSpec(card: AtlasCard, params: InspectorParams): string {
  const easing = getEasingById(params.easingId);
  const catLabel =
    card.category === 'style'
      ? 'STYLE · 视觉风格层'
      : card.category === 'motion'
        ? 'MOTION · 动效运镜层'
        : 'LIGHTING · 光影氛围层';

  return [
    `# MotionDesk AI Agent 包装配方 — ${card.code} ${card.nameZh} (${card.nameEn})`,
    '',
    `- **所属图鉴层**: ${catLabel} / ${card.subCategory}`,
    `- **画幅比例**: ${params.aspect}`,
    `- **主标题文案**: ${params.headline}`,
    `- **副标题/角标**: ${params.subline}`,
    `- **核心色板**: 背景 ${params.bgColor} | 主色 ${params.primaryColor} | 强调色 ${params.accentColor}`,
    `- **动效节奏**: 时长 ${params.duration.toFixed(2)}s | 缓动 ${easing.nameZh} (${easing.css})`,
    card.typography ? `- **推荐字体**: ${card.typography}` : null,
    card.texture ? `- **材质肌理**: ${card.texture}` : null,
    '',
    '## 执行规范（可直接喂给 Claude Code / Cursor / Codex / Grok Bot）',
    card.agentConfig,
    '',
    '## 工程实现提示',
    card.remotionHint
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function generateVideoPrompt(card: AtlasCard, params: InspectorParams): string {
  const aspectPrompt = params.aspect === '9:16' ? 'vertical 9:16 portrait frame' : 'cinematic 16:9 widescreen frame';
  return [
    `[MotionDesk Prompt · ${card.code} ${card.nameEn}]`,
    `${card.videoPrompt}, ${aspectPrompt}, palette dominated by ${params.bgColor}, ${params.primaryColor} and ${params.accentColor}, smooth ${params.duration.toFixed(2)}s kinetic timing, title card displaying "${params.headline}", crisp 60fps motion graphics, broadcast studio quality, clean typography, no watermark`,
    '',
    `中文提示词参考（即梦 / 可灵 / Seedance）：`,
    `${card.nameZh}视觉包装，${params.aspect === '9:16' ? '9:16竖屏' : '16:9横屏'}构图，主色 ${params.primaryColor} 与强调色 ${params.accentColor} 搭配底色 ${params.bgColor}，主视觉展示「${params.headline}」，动效时长约 ${params.duration.toFixed(2)} 秒，60帧丝滑专业剪辑室质感，构图高级无杂乱水印。`
  ].join('\n');
}

export function generateRemotionCode(card: AtlasCard, params: InspectorParams): string {
  const easing = getEasingById(params.easingId);
  const compName = card.nameEn.replace(/[^a-zA-Z0-9]/g, '') || 'MotionCard';
  return `import React from 'react';
import { motion } from 'framer-motion';

// MotionDesk · ${card.code} ${card.nameZh} (${card.nameEn})
// 可直接用于 React / Next.js 或作为 Remotion <AbsoluteFill> 子组件
export const ${compName}Card: React.FC<{
  headline?: string;
  subline?: string;
}> = ({
  headline = ${JSON.stringify(params.headline)},
  subline = ${JSON.stringify(params.subline)},
}) => {
  return (
    <div
      style={{
        aspectRatio: ${JSON.stringify(params.aspect === '9:16' ? '9 / 16' : '16 / 9')},
        backgroundColor: ${JSON.stringify(params.bgColor)},
        color: ${JSON.stringify(params.primaryColor)},
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '32px',
        borderRadius: '16px',
      }}
    >
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: ${(params.duration * 0.7).toFixed(2)}, ease: [${easing.bezier.join(', ')}] }}
        style={{
          color: ${JSON.stringify(params.accentColor)},
          fontSize: '12px',
          letterSpacing: '0.16em',
          fontFamily: 'monospace',
          marginBottom: '10px',
        }}
      >
        {subline}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: ${params.duration.toFixed(2)}, ease: [${easing.bezier.join(', ')}] }}
        style={{ fontSize: '32px', fontWeight: 800, lineHeight: 1.2, margin: 0 }}
      >
        {headline}
      </motion.h2>
    </div>
  );
};
`;
}

export function generateMixMasterSpec(
  style: AtlasCard,
  motion: AtlasCard,
  lighting: AtlasCard,
  headline: string,
  subline: string,
  aspect: '16:9' | '9:16'
): string {
  const easing = getEasingById(motion.defaultEasingId);
  return [
    '# MotionDesk 个人视觉指纹 · 总控包装规范 (Master Spec)',
    '',
    `- **画幅比例**: ${aspect}`,
    `- **示例主标题**: ${headline}`,
    `- **示例副标**: ${subline}`,
    `- **三库组合**: [${style.code} ${style.nameZh}] × [${motion.code} ${motion.nameZh}] × [${lighting.code} ${lighting.nameZh}]`,
    '',
    '## 1. STYLE · 视觉风格层（配色 / 字体 / 质地）',
    `- **卡片**: ${style.code} ${style.nameZh} (${style.nameEn})`,
    `- **色板**: ${style.palette.join(' / ')}`,
    style.typography ? `- **字体**: ${style.typography}` : null,
    style.texture ? `- **肌理**: ${style.texture}` : null,
    `- **规范**: ${style.agentConfig}`,
    '',
    '## 2. MOTION · 动效运镜层（节奏 / 缓动 / 物理）',
    `- **卡片**: ${motion.code} ${motion.nameZh} (${motion.nameEn})`,
    `- **时长与曲线**: ${(motion.defaultDuration || 0.7).toFixed(2)}s · ${easing.nameZh} (${easing.css})`,
    `- **规范**: ${motion.agentConfig}`,
    `- **代码思路**: ${motion.remotionHint}`,
    '',
    '## 3. LIGHTING · 光影氛围层（打光 / 镜头 / 颗粒）',
    `- **卡片**: ${lighting.code} ${lighting.nameZh} (${lighting.nameEn})`,
    `- **规范**: ${lighting.agentConfig}`,
    '',
    '## 4. 统一 AI 视频生成融合提示词',
    `${style.videoPrompt}, combined with ${motion.videoPrompt}, lit by ${lighting.videoPrompt}, ${aspect === '9:16' ? '9:16 vertical' : '16:9 widescreen'}, consistent personal brand visual fingerprint, 60fps broadcast polish.`
  ]
    .filter((line) => line !== null)
    .join('\n');
}
