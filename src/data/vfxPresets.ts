export type VfxCategory = 'card' | 'vfx';

export type VfxCardSubCategory =
  | '口播观点'
  | '数据图表'
  | '社媒弹窗'
  | '新闻与字幕'
  | '科技与测评';

export const VFX_CARD_SUBCATEGORIES: VfxCardSubCategory[] = [
  '口播观点',
  '数据图表',
  '社媒弹窗',
  '新闻与字幕',
  '科技与测评',
];

export type VfxBgMode = 'original' | 'greenscreen' | 'transparent';

export type VfxPresetId =
  | 'glass-3d-insight'
  | 'kpi-dashboard'
  | 'vs-duel-card'
  | 'social-popup'
  | 'breaking-news'
  | 'cinematic-lower-third'
  | 'dossier-stamp'
  | 'quote-highlighter'
  | 'terminal-code'
  | 'card-fan-3d'
  | 'chapter-progress'
  | 'leaderboard-bars'
  // 18 New Packaging Cards (MotionDesk 2.1)
  | 'chat-bubble-dialog'
  | 'iphone-notification'
  | 'search-bar-reveal'
  | 'pricing-tier-card'
  | 'radar-score-card'
  | 'countdown-reveal'
  | 'stock-surge-chart'
  | 'history-timeline-card'
  | 'checklist-steps-card'
  | 'subscribe-cta-bar'
  | 'warning-alert-card'
  | 'map-pin-callout'
  | 'citation-excerpt-card'
  | 'browser-window-card'
  | 'podcast-dual-card'
  | 'donut-progress-card'
  | 'cinema-subtitle-bar'
  | 'flip-reveal-card'
  // 12 High-Impact VFX
  | 'particle-swarm'
  | 'cyber-glitch'
  | 'liquid-neon-border'
  | 'hud-radar'
  | 'audio-spectrum'
  | 'volumetric-rays'
  | 'holo-prism'
  | 'kinetic-slam'
  | 'film-burn-35mm'
  | 'starfield-warp'
  | 'energy-ripple'
  | 'matrix-rain';

export interface VfxPreset {
  id: VfxPresetId;
  code: string;
  category: VfxCategory;
  subCategory?: VfxCardSubCategory;
  nameZh: string;
  nameEn: string;
  summary: string;
  tags: string[];
  defaultHeadline: string;
  defaultSubline: string;
  defaultBadge: string;
  defaultMetric: string;
  defaultPrimary: string;
  defaultAccent: string;
  defaultBg: string;
}

export interface VfxRenderConfig {
  presetId: VfxPresetId;
  headline: string;
  subline: string;
  badge: string;
  metric: string;
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  bgMode: VfxBgMode;
  speed: number;
}

export interface ColorThemePreset {
  id: string;
  name: string;
  primary: string;
  accent: string;
  bg: string;
}

export const VFX_COLOR_THEMES: ColorThemePreset[] = [
  { id: 'dark-gold', name: '暗金剪辑', primary: '#E6B86A', accent: '#38BDF8', bg: '#0A0D14' },
  { id: 'cyber-cyan', name: '赛博电光', primary: '#22D3EE', accent: '#F43F5E', bg: '#060A12' },
  { id: 'warm-paper', name: '暖纸编辑', primary: '#B85D3B', accent: '#1E293B', bg: '#F4EFE6' },
  { id: 'aurora-violet', name: '极光紫青', primary: '#A855F7', accent: '#2DD4BF', bg: '#0B0916' },
  { id: 'crimson-impact', name: '赤红高燃', primary: '#EF4444', accent: '#FACC15', bg: '#11090B' },
];

export const VFX_PRESETS: VfxPreset[] = [
  // Category A — 爆款视频包装卡片（30 套）
  {
    id: 'glass-3d-insight',
    code: 'VFX-01',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '3D 液态玻璃观点卡',
    nameEn: '3D Liquid Glass Insight',
    summary: '3D 悬浮倾斜磨砂玻璃卡片、斜向流光扫过、霓虹描边呼吸与漂浮光球，知识口播与科技观点首选。',
    tags: ['3D卡片', '毛玻璃', '口播包装', '高级感'],
    defaultHeadline: '真正拉开差距的，是视觉资产库',
    defaultSubline: '把风格、动效、光影拆成独立模块，效率提升 10 倍',
    defaultBadge: 'CORE INSIGHT · 核心观点',
    defaultMetric: '10X',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#38BDF8',
    defaultBg: '#090D16',
  },
  {
    id: 'kpi-dashboard',
    code: 'VFX-02',
    category: 'card',
    subCategory: '数据图表',
    nameZh: '高能数据飙升仪表盘',
    nameEn: 'KPI Surge Dashboard',
    summary: '核心大数字高速飙升、发光渐变柱状图逐根拔起、实时折线火花点追踪，财经/增长视频王牌卡片。',
    tags: ['数据可视化', '柱状图', '增长', '财经'],
    defaultHeadline: '3 秒留存率飙升对比',
    defaultSubline: '实测 120 条高完播视频 · 包装后平均完播增长',
    defaultBadge: 'ANALYTICS · 数据飙升',
    defaultMetric: '+348%',
    defaultPrimary: '#34D399',
    defaultAccent: '#38BDF8',
    defaultBg: '#070E14',
  },
  {
    id: 'vs-duel-card',
    code: 'VFX-03',
    category: 'card',
    subCategory: '科技与测评',
    nameZh: '左右高燃对比 PK 卡',
    nameEn: 'High-Impact VS Duel Card',
    summary: '左右双卡高速对撞锁位、中心电光 VS 徽章爆发火花粒子，产品横评、新旧方案对比一秒燃爆。',
    tags: ['对比PK', '分屏', '评测', '高燃'],
    defaultHeadline: '传统硬套模板 vs 三库解耦混搭',
    defaultSubline: '千篇一律无记忆点 | 1 分钟打造专属视觉指纹',
    defaultBadge: 'SHOWDOWN · 方案对决',
    defaultMetric: 'VS',
    defaultPrimary: '#F43F5E',
    defaultAccent: '#38BDF8',
    defaultBg: '#0A0B14',
  },
  {
    id: 'social-popup',
    code: 'VFX-04',
    category: 'card',
    subCategory: '社媒弹窗',
    nameZh: '社媒爆款弹窗 / 评论卡',
    nameEn: 'Viral Social Comment Popup',
    summary: 'X / 热评风格高质感弹窗弹性弹出，带认证蓝标、点赞数字实时跳动与漂浮红心粒子。',
    tags: ['社媒弹窗', '热评', '互动', '网感'],
    defaultHeadline: '这套动效工作台太顶了，直接导出透明底进剪映！',
    defaultSubline: '@MotionCreator · 刚刚发布 · 置顶热评',
    defaultBadge: 'TOP COMMENT · 爆款热评',
    defaultMetric: '99.8K',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#FB7185',
    defaultBg: '#0A0D14',
  },
  {
    id: 'breaking-news',
    code: 'VFX-05',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '突发新闻播报条',
    nameEn: 'Broadcast Breaking News',
    summary: '广电级底部新闻播报条：呼吸红点 LIVE 徽章、主标题滑切展开、金色分割线与底部丝滑滚动快讯。',
    tags: ['新闻条', '广电级', '快讯', '热点'],
    defaultHeadline: 'AI 视频包装正式进入 60FPS 实时合成时代',
    defaultSubline: 'BREAKING · 支持一键绿幕抠像与透明通道导出 · 剪映/PR/达芬奇通用 · ',
    defaultBadge: 'LIVE · 突发快讯',
    defaultMetric: '24H',
    defaultPrimary: '#EF4444',
    defaultAccent: '#E6B86A',
    defaultBg: '#0A0C12',
  },
  {
    id: 'cinematic-lower-third',
    code: 'VFX-06',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '电影感人物名片条',
    nameEn: 'Cinematic Lower Third',
    summary: '竖向流金光柱先立起，随后遮罩揭幕人物姓名与头衔并掠过一道精致镜头炫光，访谈与纪录片标配。',
    tags: ['人物名片', 'Lower Third', '访谈', '电影感'],
    defaultHeadline: '林风 · 资深动态图形导演',
    defaultSubline: 'CREATIVE DIRECTOR · 10 年商业视频包装经验',
    defaultBadge: 'SPEAKER · 主讲嘉宾',
    defaultMetric: '01',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#38BDF8',
    defaultBg: '#0A0C10',
  },
  {
    id: 'dossier-stamp',
    code: 'VFX-07',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '卷宗档案卡 + 红章砸落',
    nameEn: 'Classified Dossier & Stamp',
    summary: '暖纸档案卷宗卡片滑入展开，紧接着「核心结论」粗红印章重重砸落并触发微震屏与墨尘飞溅。',
    tags: ['档案', '印章砸落', '打假', '揭秘'],
    defaultHeadline: '90% 新手做视频踩过的 3 个致命误区',
    defaultSubline: 'CASE FILE #2026-07 · 经实测数据复核确认',
    defaultBadge: 'CONFIDENTIAL · 机密卷宗',
    defaultMetric: '核心结论',
    defaultPrimary: '#DC2626',
    defaultAccent: '#1F1A17',
    defaultBg: '#161310',
  },
  {
    id: 'quote-highlighter',
    code: 'VFX-08',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '荧光笔划重点金句卡',
    nameEn: 'Marker Highlight Quote Card',
    summary: '大号编辑部引号与精致排版卡片，搭配流畅荧光笔高亮色带自左向右一笔扫过核心金句。',
    tags: ['金句', '荧光笔', '划重点', '读书科普'],
    defaultHeadline: '动作与风格彻底分离，才能混搭出个人指纹',
    defaultSubline: '—— MotionDesk 视频包装方法论 · 第 04 节',
    defaultBadge: 'KEY QUOTE · 金句划重点',
    defaultMetric: '重点',
    defaultPrimary: '#FACC15',
    defaultAccent: '#38BDF8',
    defaultBg: '#0C0F16',
  },
  {
    id: 'terminal-code',
    code: 'VFX-09',
    category: 'card',
    subCategory: '科技与测评',
    nameZh: '极客代码终端打字卡',
    nameEn: 'Hacker Terminal Code Card',
    summary: '暗黑玻璃 macOS 终端窗口，语法高亮代码逐字敲击输出配闪烁光标与绿色 [BUILD PASSED] 徽章。',
    tags: ['终端', '代码', 'AI技术', '打字机'],
    defaultHeadline: 'npx motiondesk render --fps 60 --alpha',
    defaultSubline: '✓ 渲染引擎就绪 · 导出 1280×720 透明通道动效',
    defaultBadge: 'CLI · 终端演示',
    defaultMetric: 'BUILD PASSED',
    defaultPrimary: '#10B981',
    defaultAccent: '#38BDF8',
    defaultBg: '#050A0E',
  },
  {
    id: 'card-fan-3d',
    code: 'VFX-10',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '3D 多卡扇形摊牌',
    nameEn: '3D Staggered Card Fan',
    summary: '三张立体层次卡片围绕底部轴心扇形优雅摊开，流光高光依次掠过三张要点卡，方法论拆解神器。',
    tags: ['3D扇形', '多卡片', '三步法', '盘点'],
    defaultHeadline: '爆款视频包装的三大底层引擎',
    defaultSubline: '01 风格定调 · 02 动效控节奏 · 03 光影提质感',
    defaultBadge: '3-STEP DECK · 扇形摊牌',
    defaultMetric: '03',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#A855F7',
    defaultBg: '#090B14',
  },
  {
    id: 'chapter-progress',
    code: 'VFX-11',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '章节进度与时间轴卡',
    nameEn: 'Chapter Timeline Tracker',
    summary: '四段式发光视频章节导航条，能量光束平滑推进并依次点亮当前章节节点，大幅提升长视频完播率。',
    tags: ['进度条', '章节导航', '时间轴', '长视频'],
    defaultHeadline: '第二章：三库解耦与实时合成',
    defaultSubline: '01 痛点 | 02 拆解 | 03 实操 | 04 导出',
    defaultBadge: 'CHAPTER · 章节进度',
    defaultMetric: '65%',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#080C14',
  },
  {
    id: 'leaderboard-bars',
    code: 'VFX-12',
    category: 'card',
    subCategory: '数据图表',
    nameZh: '榜单排行动态条形卡',
    nameEn: 'Animated Ranking Leaderboard',
    summary: 'Top 4 发光水平进度条丝滑竞速展开，前端带流光亮头与实时跳动百分比数值，盘点类视频必备。',
    tags: ['排行榜', '条形图', '盘点', '数据'],
    defaultHeadline: '创作者最常用动效类型 TOP 4',
    defaultSubline: '数据可视化 94% | 玻璃观点卡 88% | 人物名片 82% | 粒子片头 76%',
    defaultBadge: 'RANKING · 热门榜单',
    defaultMetric: 'TOP 4',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#2DD4BF',
    defaultBg: '#080D14',
  },

  // === 18 New Packaging Cards ===
  {
    id: 'chat-bubble-dialog',
    code: 'VFX-25',
    category: 'card',
    subCategory: '社媒弹窗',
    nameZh: '微信 / 聊天气泡对话卡',
    nameEn: 'Chat Bubble Dialog Card',
    summary: '三轮对话气泡依次弹性弹出，穿插动态「对方正在输入…」省略号动画与已读双勾，剧情与情景口播利器。',
    tags: ['聊天气泡', '微信对话', '情景演绎', '社媒'],
    defaultHeadline: '老板：这套视频包装明天能上线吗？',
    defaultSubline: '用 MotionDesk 改完文案 10 秒直接导出透明底视频 | 老板：太效率了，今晚加鸡腿！',
    defaultBadge: 'CHAT · 情景对话',
    defaultMetric: '已读 ✓✓',
    defaultPrimary: '#22C55E',
    defaultAccent: '#38BDF8',
    defaultBg: '#0A0D14',
  },
  {
    id: 'iphone-notification',
    code: 'VFX-26',
    category: 'card',
    subCategory: '社媒弹窗',
    nameZh: '手机灵动通知弹窗',
    nameEn: 'iOS Frosted Notification',
    summary: '磨砂玻璃灵动通知横幅自顶部弹性滑落，带发光图标徽章、渐变描边、时间戳与突发消息提示。',
    tags: ['灵动通知', '手机弹窗', 'iOS', '网感'],
    defaultHeadline: '你的视频播放量刚刚突破 100 万！',
    defaultSubline: 'MotionDesk · 刚导出 3 套包装卡片 · 完播率提升 68%',
    defaultBadge: 'NOTIFICATION · 刚刚',
    defaultMetric: '1M+',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#090C14',
  },
  {
    id: 'search-bar-reveal',
    code: 'VFX-27',
    category: 'card',
    subCategory: '科技与测评',
    nameZh: '搜索框联想直达卡',
    nameEn: 'Search Bar Autocomplete',
    summary: '玻璃搜索框逐字键入核心关键词，顺滑展开高亮下拉联想词条并触发点击光圈，痛点引入与科普开场绝配。',
    tags: ['搜索框', '联想词', '开头引入', '科技'],
    defaultHeadline: '如何做出百万博主同款视频包装？',
    defaultSubline: 'MotionDesk 一键导出透明底卡片 | 剪映绿幕抠像 3 秒合成 | 30 套爆款动态包装',
    defaultBadge: 'SEARCH · 热搜直达',
    defaultMetric: '⌘K',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#080C16',
  },
  {
    id: 'pricing-tier-card',
    code: 'VFX-28',
    category: 'card',
    subCategory: '科技与测评',
    nameZh: '三档方案 / 价格对比卡',
    nameEn: '3-Tier Pricing Comparison',
    summary: '三列对比方案卡片依次立起，中间主推档位抬升发光并亮起「推荐」角标，产品带货与 SaaS 测评神器。',
    tags: ['价格对比', '三档方案', '带货测评', '转化'],
    defaultHeadline: '三套视频包装方案横评',
    defaultSubline: '外包定制 ¥3000/条 | MotionDesk 免费直出 | 传统模板 ¥199/月',
    defaultBadge: '推荐方案',
    defaultMetric: '¥0',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#38BDF8',
    defaultBg: '#090C14',
  },
  {
    id: 'radar-score-card',
    code: 'VFX-29',
    category: 'card',
    subCategory: '数据图表',
    nameZh: '六边形能力雷达评分卡',
    nameEn: 'Hexagonal Radar Score Card',
    summary: '六维能力雷达多边形从中心丝滑扩张，顶点发光脉动并标注各维度名称，右侧大号综合评分冲击力拉满。',
    tags: ['雷达图', '六边形战士', '评分', '数码评测'],
    defaultHeadline: '综合实力六边形评测',
    defaultSubline: '颜值 96 | 流畅 98 | 实用 95 | 效率 99 | 导出 94 | 创意 92',
    defaultBadge: 'RADAR · 综合评分',
    defaultMetric: '9.6',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#070B14',
  },
  {
    id: 'countdown-reveal',
    code: 'VFX-30',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '高燃倒计时悬念揭晓卡',
    nameEn: 'Countdown Suspense Reveal',
    summary: '发光圆形倒计时环「3 → 2 → 1」精准跳动蓄力，归零瞬间引爆能量冲击环揭晓重磅标题。',
    tags: ['倒计时', '悬念', '重磅揭晓', '片头'],
    defaultHeadline: '终极答案正式揭晓！',
    defaultSubline: 'COUNTDOWN COMPLETE · 锁定下一秒核心高潮',
    defaultBadge: 'COUNTDOWN · 倒计时',
    defaultMetric: '3·2·1',
    defaultPrimary: '#F43F5E',
    defaultAccent: '#FACC15',
    defaultBg: '#0D080D',
  },
  {
    id: 'stock-surge-chart',
    code: 'VFX-31',
    category: 'card',
    subCategory: '数据图表',
    nameZh: 'K 线 / 营收暴涨走势卡',
    nameEn: 'Candlestick Surge Chart',
    summary: '专业发光 K 线柱叠加渐变面积曲线一路向上拉升，顶部脉冲锚点实时标出暴涨涨幅标签，财经商业必用。',
    tags: ['K线', '营收暴涨', '股票财经', '趋势'],
    defaultHeadline: '单月频道流量与营收暴涨曲线',
    defaultSubline: 'Q1 – Q4 持续突破历史新高 · 复利增长拐点已现',
    defaultBadge: 'MARKET SURGE · 暴涨走势',
    defaultMetric: '+426%',
    defaultPrimary: '#10B981',
    defaultAccent: '#38BDF8',
    defaultBg: '#060D12',
  },
  {
    id: 'history-timeline-card',
    code: 'VFX-32',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '里程碑时间轴演进卡',
    nameEn: 'Milestone History Timeline',
    summary: '横向发光时间轴自左向右逐年点亮（2023 → 2026），上下交错浮出关键事件节点标签，历史与品牌演进首选。',
    tags: ['时间轴', '里程碑', '品牌史', '演进'],
    defaultHeadline: 'AI 视频创作工具 4 年演进史',
    defaultSubline: '2023 文生图萌芽 | 2024 动效初现 | 2025 多模态爆发 | 2026 实时工作台',
    defaultBadge: 'TIMELINE · 演进脉络',
    defaultMetric: '2023–2026',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#38BDF8',
    defaultBg: '#090C14',
  },
  {
    id: 'checklist-steps-card',
    code: 'VFX-33',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '三步清单逐条打勾卡',
    nameEn: 'Animated 3-Step Checklist',
    summary: '干净高级的编辑部步骤卡片，3 条实操行动项依次滑入并逐一亮起发光勾选徽章（✓），干货总结超高转化。',
    tags: ['清单打勾', '三步法', '干货总结', '教程'],
    defaultHeadline: '新手 3 分钟做出高级包装清单',
    defaultSubline: '挑选匹配场景的包装卡片 | 在线替换标题与核心数据 | 一键导出透明底拖进剪映',
    defaultBadge: 'CHECKLIST · 实操清单',
    defaultMetric: '3 / 3',
    defaultPrimary: '#34D399',
    defaultAccent: '#E6B86A',
    defaultBg: '#090D14',
  },
  {
    id: 'subscribe-cta-bar',
    code: 'VFX-34',
    category: 'card',
    subCategory: '社媒弹窗',
    nameZh: '一键三连 / 关注提醒条',
    nameEn: 'Creator Subscribe & Like CTA',
    summary: '高质感磨砂玻璃底部关注条，带晃动小铃铛、点赞/投币/收藏爆发粒子与点击水波纹，片尾涨粉必备。',
    tags: ['一键三连', '关注提醒', '片尾CTA', '涨粉'],
    defaultHeadline: '点赞收藏防走丢，下期更硬核！',
    defaultSubline: '关注 @MotionDesk · 每周分享爆款视频包装技巧',
    defaultBadge: 'SUBSCRIBE · 一键三连',
    defaultMetric: '已关注 ✓',
    defaultPrimary: '#F43F5E',
    defaultAccent: '#FACC15',
    defaultBg: '#0B0B12',
  },
  {
    id: 'warning-alert-card',
    code: 'VFX-35',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '红黑榜 / 避坑警告卡',
    nameEn: 'Caution Hazard Alert Card',
    summary: '高反差工业风警示卡：顶部流动黑黄斜纹警戒带、脉冲三角警告标与醒目避坑大字，防踩坑选题吸睛利器。',
    tags: ['避坑警告', '红黑榜', '警示条', '工业风'],
    defaultHeadline: '千万别再用廉价默认花字了！',
    defaultSubline: 'WARNING · 画面质感下降 80%，直接拉低观众信任感',
    defaultBadge: 'ALERT · 高能避坑',
    defaultMetric: '注意!',
    defaultPrimary: '#FACC15',
    defaultAccent: '#EF4444',
    defaultBg: '#110C08',
  },
  {
    id: 'map-pin-callout',
    code: 'VFX-36',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '地图坐标 / 城市打卡卡',
    nameEn: 'Topographic GPS Map Callout',
    summary: '暗黑等高线科技地图网格上，脉冲 GPS 坐标针从天而降锁定位置，旁侧弹出精致城市名与经纬度铭牌。',
    tags: ['地图坐标', '城市打卡', '旅拍', '地理科普'],
    defaultHeadline: '中国 · 广州 · 珠江新城',
    defaultSubline: '23.1291° N, 113.2644° E · 国际视觉创意中心',
    defaultBadge: 'GPS LOCATOR · 坐标打卡',
    defaultMetric: '23.1°N',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#060B12',
  },
  {
    id: 'citation-excerpt-card',
    code: 'VFX-37',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '书籍 / 论文摘录引用卡',
    nameEn: 'Editorial Book & Paper Citation',
    summary: '高级学术与书评引用卡片：左侧典雅竖线来源栏、核心论断动态下划线扫过与底部文献出处角标。',
    tags: ['书籍摘录', '论文引用', '书评', '深度科普'],
    defaultHeadline: '视觉节奏决定了观众前五秒的去留。',
    defaultSubline: '摘自《动态图形设计原理》· 第 03 章 · P.142',
    defaultBadge: 'CITATION · 权威摘录',
    defaultMetric: 'P.142',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#94A3B8',
    defaultBg: '#0E0D0C',
  },
  {
    id: 'browser-window-card',
    code: 'VFX-38',
    category: 'card',
    subCategory: '科技与测评',
    nameZh: '浏览器 / 桌面窗口演示卡',
    nameEn: 'macOS Glass Browser Showcase',
    summary: '暗黑玻璃 macOS 浏览器窗口优雅升起，带三色窗口圆点、地址栏流动加载光束与清晰产品卖点展示区。',
    tags: ['浏览器窗口', 'SaaS演示', '软件评测', '桌面UI'],
    defaultHeadline: '打开浏览器，直接生产广播级动效',
    defaultSubline: 'https://motiondesk.studio · 零安装 · 60FPS 实时录制导出',
    defaultBadge: 'WEB APP · 窗口演示',
    defaultMetric: 'v2.0',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#A855F7',
    defaultBg: '#080B14',
  },
  {
    id: 'podcast-dual-card',
    code: 'VFX-39',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '双人播客连麦字幕卡',
    nameEn: 'Dual Speaker Podcast Card',
    summary: '双人头像卡片交替亮起发光声浪光环，配迷你律动均衡器与下方大号金句字幕，对谈切片与播客视频标配。',
    tags: ['双人播客', '连麦', '对谈切片', '字幕卡'],
    defaultHeadline: '“好的视觉包装不是炫技，而是帮观众听懂你。”',
    defaultSubline: '主播 Alex  ×  嘉宾 林风 · 第 42 期深度对谈',
    defaultBadge: 'PODCAST · 连麦金句',
    defaultMetric: 'EP.42',
    defaultPrimary: '#A855F7',
    defaultAccent: '#38BDF8',
    defaultBg: '#090914',
  },
  {
    id: 'donut-progress-card',
    code: 'VFX-40',
    category: 'card',
    subCategory: '数据图表',
    nameZh: '双环占比 / 进度仪表卡',
    nameEn: 'Dual Donut Gauge Metrics',
    summary: '双圆环发光进度仪表同步丝滑扫至目标百分比，中心数字实时跳动读数，适合调研占比与完成度展示。',
    tags: ['环形图', '占比数据', '仪表盘', '可视化'],
    defaultHeadline: '视觉包装对完播率的核心贡献',
    defaultSubline: '前 3 秒留存贡献 86% | 全片完播提升 74%',
    defaultBadge: 'DONUT METRICS · 占比仪表',
    defaultMetric: '86%',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#070B14',
  },
  {
    id: 'cinema-subtitle-bar',
    code: 'VFX-41',
    category: 'card',
    subCategory: '新闻与字幕',
    nameZh: '双语电影感字幕下栏',
    nameEn: 'Bilingual Cinema Subtitle Bar',
    summary: '经典宽银幕电影感底部双语字幕栏：精致暗金细线分隔、锐利中文大字配宽字距电影英文副标。',
    tags: ['双语字幕', '电影感', '纪录片', '情感独白'],
    defaultHeadline: '每一帧克制的留白，都在替你讲故事。',
    defaultSubline: 'EVERY RESTRAINED FRAME TELLS YOUR STORY WITH CLARITY.',
    defaultBadge: 'SUBTITLE · 电影字幕',
    defaultMetric: '2.39:1',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#F8FAFC',
    defaultBg: '#07080B',
  },
  {
    id: 'flip-reveal-card',
    code: 'VFX-42',
    category: 'card',
    subCategory: '口播观点',
    nameZh: '3D 知识点盲盒翻转卡',
    nameEn: '3D Mystery Flip Reveal Card',
    summary: '立体 3D 水平翻转动画：从神秘问号「?」盲盒正面伴随高光扫过丝滑翻转 180°，揭晓发光核心答案！',
    tags: ['3D翻转', '盲盒揭晓', '问答互动', '反转'],
    defaultHeadline: '答案：把 80% 精力花在黄金前 3 秒',
    defaultSubline: '点击翻牌 · 90% 创作者忽略的流量密码',
    defaultBadge: 'FLIP CARD · 翻牌揭晓',
    defaultMetric: '?',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#A855F7',
    defaultBg: '#0A0B14',
  },

  // Category B — 高阶炫酷视觉特效（12 套）
  {
    id: 'particle-swarm',
    code: 'VFX-13',
    category: 'vfx',
    nameZh: 'Canvas 星云粒子汇聚标题',
    nameEn: 'Nebula Particle Swarm Title',
    summary: '160+ 颗发光星云粒子在涡旋轨道中环绕汇聚，中心标题伴随能量辉光脉动浮现，大片级片头。',
    tags: ['粒子特效', '星云', '片头', '炫酷'],
    defaultHeadline: 'MOTIONDESK 2.0',
    defaultSubline: 'NEXT-GEN 60FPS CANVAS VFX ENGINE',
    defaultBadge: 'PARTICLE ENGINE · 星云粒子',
    defaultMetric: '160+',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E6B86A',
    defaultBg: '#050811',
  },
  {
    id: 'cyber-glitch',
    code: 'VFX-14',
    category: 'vfx',
    nameZh: '赛博 RGB 故障撕裂标题',
    nameEn: 'Cyber RGB Glitch Tear',
    summary: '真实水平切片错位、红青 RGB 通道分离、CRT 扫描线与随机数字噪点块高频爆发，强反转必用。',
    tags: ['故障风', 'RGB色散', '赛博', '高能转折'],
    defaultHeadline: 'SYSTEM OVERRIDE',
    defaultSubline: '打破传统剪辑边界 · 赛博故障视觉冲击',
    defaultBadge: 'GLITCH · 信号撕裂',
    defaultMetric: 'ERR_99',
    defaultPrimary: '#22D3EE',
    defaultAccent: '#F43F5E',
    defaultBg: '#06070D',
  },
  {
    id: 'liquid-neon-border',
    code: 'VFX-15',
    category: 'vfx',
    nameZh: '液态霓虹流光描边卡',
    nameEn: 'Liquid Neon Conic Border',
    summary: '多色霓虹流光沿暗黑曜石卡片边缘 360° 丝滑旋转，自带高阶外发光晕与动能大字揭幕。',
    tags: ['流光边框', '霓虹', '卡片特效', '发布会'],
    defaultHeadline: '极速流光 · 旗舰包装',
    defaultSubline: '360° 连续锥形霓虹光带实时驱动',
    defaultBadge: 'NEON FLOW · 流光描边',
    defaultMetric: '60FPS',
    defaultPrimary: '#A855F7',
    defaultAccent: '#22D3EE',
    defaultBg: '#070812',
  },
  {
    id: 'hud-radar',
    code: 'VFX-16',
    category: 'vfx',
    nameZh: '科技 HUD 雷达扫描瞄准框',
    nameEn: 'Tactical HUD Radar Lock',
    summary: '半透明雷达扇形持续旋转扫描、同心刻度环与四角战术瞄准框精准锁定，配实时遥测坐标读数。',
    tags: ['HUD', '雷达扫描', '科技感', '硬核拆解'],
    defaultHeadline: 'TARGET LOCKED · 核心锁定',
    defaultSubline: 'LAT 31.2304°N · LNG 121.4737°E · TELEMETRY ACTIVE',
    defaultBadge: 'HUD SCAN · 战术雷达',
    defaultMetric: '99.4%',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#10B981',
    defaultBg: '#040B12',
  },
  {
    id: 'audio-spectrum',
    code: 'VFX-17',
    category: 'vfx',
    nameZh: '实时音频律动频谱卡',
    nameEn: 'Neon Audio Spectrum Card',
    summary: '32 根镜像霓虹频谱柱随低音鼓点和谐波丝滑律动，配悬浮声波卡片与扩散低音脉冲环。',
    tags: ['音频频谱', '声波', '播客', '音乐'],
    defaultHeadline: '播客金句 · 实时声波律动',
    defaultSubline: 'NOW PLAYING · 48KHZ STUDIO MASTER',
    defaultBadge: 'AUDIO FX · 频谱可视化',
    defaultMetric: '128 BPM',
    defaultPrimary: '#22D3EE',
    defaultAccent: '#C084FC',
    defaultBg: '#070914',
  },
  {
    id: 'volumetric-rays',
    code: 'VFX-18',
    category: 'vfx',
    nameZh: '电影级丁达尔光束扫光',
    nameEn: 'Volumetric Tyndall Light Rays',
    summary: '多道斜射金色/青色体积光柱缓慢横扫画面，无数发光微尘在光束中漂浮，营造宏大史诗电影感。',
    tags: ['丁达尔光', '体积光', '史诗片头', '电影感'],
    defaultHeadline: '光影之间，重塑叙事',
    defaultSubline: 'CINEMATIC VOLUMETRIC LIGHTING ENGINE',
    defaultBadge: 'CINEMA · 丁达尔扫光',
    defaultMetric: '4K HDR',
    defaultPrimary: '#E6B86A',
    defaultAccent: '#FEF3C7',
    defaultBg: '#080A0F',
  },
  {
    id: 'holo-prism',
    code: 'VFX-19',
    category: 'vfx',
    nameZh: '全息棱镜折射卡片',
    nameEn: 'Holographic Prism Foil Card',
    summary: '金属质感潮酷卡片表面流淌彩虹全息箔片光带，伴随棱镜折射高光与微闪星芒。',
    tags: ['全息镭射', '棱镜', '潮酷', '新品预告'],
    defaultHeadline: 'HOLOGRAPHIC EDITION',
    defaultSubline: '全息彩虹折射镀膜 · 未来感视觉卡片',
    defaultBadge: 'PRISM FOIL · 全息折射',
    defaultMetric: '2026',
    defaultPrimary: '#C084FC',
    defaultAccent: '#38BDF8',
    defaultBg: '#090B16',
  },
  {
    id: 'kinetic-slam',
    code: 'VFX-20',
    category: 'vfx',
    nameZh: '动能排版冲击波',
    nameEn: 'Kinetic Slam Shockwave',
    summary: '超大号粗体标题踩点重击砸入画心，瞬间向外引爆多层同心能量冲击波与放射速度线。',
    tags: ['冲击波', '动能排字', '卡点', '开头钩子'],
    defaultHeadline: '3 秒锁死注意力',
    defaultSubline: 'IMPACT KINETIC SHOCKWAVE · 高燃开场',
    defaultBadge: 'IMPACT · 动能重击',
    defaultMetric: 'BOOM',
    defaultPrimary: '#F43F5E',
    defaultAccent: '#FACC15',
    defaultBg: '#0D080B',
  },
  {
    id: 'film-burn-35mm',
    code: 'VFX-21',
    category: 'vfx',
    nameZh: '35mm 胶片烧灼与放映框',
    nameEn: '35mm Analog Film Burn',
    summary: '动态滚动的 35mm 胶片齿孔边框、温暖琥珀红有机漏光烧灼波浪、银盐颗粒与实时走字时间码。',
    tags: ['胶片', '漏光烧灼', '复古电影', '旅拍'],
    defaultHeadline: 'KODAK 35MM · 胶片记忆',
    defaultSubline: 'ANALOG LIGHT LEAK & RUNNING TIMECODE',
    defaultBadge: 'FILM 400 · 胶片放映',
    defaultMetric: '24FPS',
    defaultPrimary: '#F59E0B',
    defaultAccent: '#EF4444',
    defaultBg: '#120D0A',
  },
  {
    id: 'starfield-warp',
    code: 'VFX-22',
    category: 'vfx',
    nameZh: '星空穿梭 Warp 速度线',
    nameEn: 'Hyperspace Starfield Warp',
    summary: '经典 3D 径向超光速星光拉丝向四周极速飞驰，托举科幻感发光大标题，硬核科普与开场神器。',
    tags: ['星空穿梭', '速度线', '科幻', '片头'],
    defaultHeadline: 'WARP SPEED · 跃迁未来',
    defaultSubline: 'HYPERSPACE 3D RADIAL VELOCITY FIELD',
    defaultBadge: 'SCI-FI · 超光速跃迁',
    defaultMetric: 'MACH 9',
    defaultPrimary: '#38BDF8',
    defaultAccent: '#E0F2FE',
    defaultBg: '#03060E',
  },
  {
    id: 'energy-ripple',
    code: 'VFX-23',
    category: 'vfx',
    nameZh: '水波纹能量脉冲环',
    nameEn: 'Sonic Energy Pulse Ripple',
    summary: '多层发光能量脉冲环从中心徽章不断向外涟漪扩散，配合节奏闪光与通透声波质感。',
    tags: ['能量环', '脉冲波纹', '科技发布', 'Logo展示'],
    defaultHeadline: 'PULSE · 能量共振',
    defaultSubline: 'CONCENTRIC SONIC WAVEFRONT VISUALIZER',
    defaultBadge: 'RIPPLE · 能量脉冲',
    defaultMetric: 'SYNC',
    defaultPrimary: '#2DD4BF',
    defaultAccent: '#38BDF8',
    defaultBg: '#050D12',
  },
  {
    id: 'matrix-rain',
    code: 'VFX-24',
    category: 'vfx',
    nameZh: '矩阵数字雨科技幕布',
    nameEn: 'Matrix Digital Rain Curtain',
    summary: '高亮度头部字符拖曳发光青绿数字瀑布倾泻而下，居中悬浮黑客风科技铭牌，AI 与安全题材绝配。',
    tags: ['数字雨', '黑客帝国', 'AI', '代码幕布'],
    defaultHeadline: 'NEURAL MATRIX · 觉醒',
    defaultSubline: 'REALTIME PROCEDURAL GLYPH STREAM',
    defaultBadge: 'MATRIX · 数字雨',
    defaultMetric: '0xFF',
    defaultPrimary: '#10B981',
    defaultAccent: '#34D399',
    defaultBg: '#030A07',
  },
];

export function generateVfxAgentSpec(preset: VfxPreset, cfg: VfxRenderConfig, aspect: '16:9' | '9:16'): string {
  return [
    `# MotionDesk 2.0 炫酷动效规范 — ${preset.code} ${preset.nameZh} (${preset.nameEn})`,
    '',
    `- **画幅与背景模式**: ${aspect} · ${cfg.bgMode === 'greenscreen' ? '绿幕抠像 (#00FF00)' : cfg.bgMode === 'transparent' ? '透明通道 (Alpha)' : '原效果背景'}`,
    `- **主标题**: ${cfg.headline}`,
    `- **副标题/正文**: ${cfg.subline}`,
    `- **角标徽章**: ${cfg.badge}`,
    `- **核心数值/关键词**: ${cfg.metric}`,
    `- **配色**: 主色 ${cfg.primaryColor} | 强调色 ${cfg.accentColor} | 底色 ${cfg.bgColor}`,
    `- **动画倍速**: ${cfg.speed.toFixed(1)}x`,
    '',
    '## 视觉与动效描述',
    preset.summary,
    '',
    '## 剪辑软件工作流建议',
    cfg.bgMode === 'greenscreen'
      ? '已启用 #00FF00 纯绿幕背景：直接将导出的 .webm 拖入剪映/PR/达芬奇上层轨道，使用「色度抠图 / 超级键」吸取绿色即可 1 秒叠加到口播画面上。'
      : cfg.bgMode === 'transparent'
        ? '已启用透明通道 Alpha：导出的 PNG 或 VP9 WebM 自带透明背景，可直接叠加在视频轨道上方。'
        : '原效果暗黑剪辑室背景：适合作为独立片头、转场卡或信息展示全屏镜头使用。',
  ].join('\n');
}

export function generateVfxVideoPrompt(preset: VfxPreset, cfg: VfxRenderConfig, aspect: '16:9' | '9:16'): string {
  return [
    `[MotionDesk 2.0 VFX Prompt · ${preset.code} ${preset.nameEn}]`,
    `High-impact 60fps motion graphics overlay: ${preset.nameEn}, displaying headline "${cfg.headline}", subline "${cfg.subline}", metric "${cfg.metric}", glowing ${cfg.primaryColor} and ${cfg.accentColor} accents, ${aspect === '9:16' ? 'vertical 9:16 portrait' : 'widescreen 16:9'}, ${cfg.bgMode === 'greenscreen' ? 'isolated on solid #00FF00 chroma key green screen background' : 'sleek dark obsidian studio background'}, crisp broadcast quality, ultra-smooth 60fps animation.`,
    '',
    `中文提示词（即梦 / 可灵 / Seedance）：`,
    `${preset.nameZh}动态视频包装，${aspect === '9:16' ? '9:16竖屏' : '16:9横屏'}，画面主体展示「${cfg.headline}」与高亮数据「${cfg.metric}」，主色 ${cfg.primaryColor} 配强调色 ${cfg.accentColor}，${cfg.bgMode === 'greenscreen' ? '纯绿色绿幕背景方便抠像' : '高级暗黑剪辑室背景'}，60帧丝滑电影级动态图形质感。`
  ].join('\n');
}

export function generateVfxRemotionCode(preset: VfxPreset, cfg: VfxRenderConfig, aspect: '16:9' | '9:16'): string {
  return `import React, { useEffect, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { renderVfxFrame } from './engine/vfxCanvasEngine';

// MotionDesk 2.0 · ${preset.code} ${preset.nameZh}
export const ${preset.id.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase())}Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    renderVfxFrame(ctx, width, height, (frame / fps) * ${cfg.speed.toFixed(2)}, {
      presetId: ${JSON.stringify(preset.id)},
      headline: ${JSON.stringify(cfg.headline)},
      subline: ${JSON.stringify(cfg.subline)},
      badge: ${JSON.stringify(cfg.badge)},
      metric: ${JSON.stringify(cfg.metric)},
      primaryColor: ${JSON.stringify(cfg.primaryColor)},
      accentColor: ${JSON.stringify(cfg.accentColor)},
      bgColor: ${JSON.stringify(cfg.bgColor)},
      bgMode: ${JSON.stringify(cfg.bgMode)},
      speed: ${cfg.speed.toFixed(2)},
    });
  }, [frame, fps, width, height]);

  return <canvas ref={canvasRef} width={${aspect === '9:16' ? 720 : 1280}} height={${aspect === '9:16' ? 1280 : 720}} />;
};
`;
}
