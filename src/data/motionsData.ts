import { AtlasCard } from '../types';

export const MOTIONS_DATA: AtlasCard[] = [
  {
    "id": "motion-037",
    "code": "No.037",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Pop-in 弹性弹入",
    "nameEn": "Elastic Pop-in",
    "summary": "元素从 0.65 倍急速放大至 1.06 倍再轻弹回 1.0，干脆利落又自带亲和活力。",
    "palette": [
      "#0E121B",
      "#171E2E",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "弹性",
      "入场",
      "万能高频",
      "图标卡片"
    ],
    "useCases": [
      "关键词弹出",
      "表情包/贴纸入场",
      "核心结论卡片"
    ],
    "animKind": "pop-in",
    "defaultDuration": 0.55,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "采用 Elastic Pop-in 入场：scale 0.65 -> 1.06 -> 1.0，opacity 0 -> 1，时长 0.55s，缓动 cubic-bezier(0.34, 1.56, 0.64, 1)。",
    "videoPrompt": "snappy elastic pop-in entrance animation, subtle playful bounce overshoot, crisp 60fps UI card appearance",
    "remotionHint": "使用 Remotion spring({ fps, frame, config: { damping: 12, stiffness: 220 } }) 驱动 scale。"
  },
  {
    "id": "motion-038",
    "code": "No.038",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Overshoot 过冲回弹",
    "nameEn": "Overshoot Snap",
    "summary": "沿轴线高速滑入冲过目标位 14px 后精准回拉锁定，自带工业级物理惯性。",
    "palette": [
      "#0E121B",
      "#171E2E",
      "#38BDF8",
      "#A855F7"
    ],
    "tags": [
      "过冲",
      "惯性",
      "物理感",
      "标题入场"
    ],
    "useCases": [
      "章节标题",
      "侧边信息条",
      "产品卖点切入"
    ],
    "animKind": "overshoot",
    "defaultDuration": 0.65,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "使用 Overshoot 过冲滑入：translateX(-60px) 冲至 +12px 后迅速回锁 0px，配合轻微运动模糊感，时长 0.65s。",
    "videoPrompt": "dynamic overshoot slide-in motion with crisp physical momentum and recoil lock, sleek motion design",
    "remotionHint": "利用弹簧曲线或分段 interpolate 实现冲过目标点再回弹的惯性节奏。"
  },
  {
    "id": "motion-039",
    "code": "No.039",
    "category": "motion",
    "subCategory": "文字与排版",
    "nameZh": "Kinetic Type 动能排字",
    "nameEn": "Kinetic Typography",
    "summary": "多行大字沿中轴错位切入、字距动态收紧与缩放共振，预告片与金句混剪灵魂动效。",
    "palette": [
      "#0E121B",
      "#18181B",
      "#F8FAFC",
      "#EF4444"
    ],
    "tags": [
      "动能排字",
      "大字",
      "高燃",
      "钩子"
    ],
    "useCases": [
      "开头 3 秒钩子",
      "强观点宣言",
      "混剪卡点"
    ],
    "animKind": "kinetic-type",
    "defaultDuration": 0.75,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "多行文字交错反向切入，字距从 0.22em 收紧至 -0.02em，主关键词同步放大 1.08x 并切换高亮反色。",
    "videoPrompt": "energetic kinetic typography animation, bold stacked words sliding from opposite directions with rhythmic tracking tightening",
    "remotionHint": "拆分为行/词数组，按 4 帧 stagger 错峰触发位移与 letterSpacing 插值。"
  },
  {
    "id": "motion-040",
    "code": "No.040",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Count-up 数字滚动",
    "nameEn": "Metric Count-up",
    "summary": "核心数据从 0 加速飙升并在末段丝滑减速定格，瞬间放大数字冲击力与可信度。",
    "palette": [
      "#0D131D",
      "#162032",
      "#34D399",
      "#38BDF8"
    ],
    "tags": [
      "数据",
      "数字滚动",
      "财经",
      "增长"
    ],
    "useCases": [
      "营收/涨幅展示",
      "性能跑分对比",
      "年度盘点"
    ],
    "animKind": "count-up",
    "defaultDuration": 1.1,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "等宽数字 tabular-nums 从 0 按 expo-out 曲线滚动至目标值，定格瞬间数值微弹 1.04x 并亮起单位后缀。",
    "videoPrompt": "smooth high-speed digital counter rolling up and decelerating cleanly onto target metric, crisp fintech infographic motion",
    "remotionHint": "结合 fontVariantNumeric: \"tabular-nums\" 避免数字跳动抖宽，用 easeOutExpo 插值整数。"
  },
  {
    "id": "motion-041",
    "code": "No.041",
    "category": "motion",
    "subCategory": "文字与排版",
    "nameZh": "Typewriter 终端打字",
    "nameEn": "Terminal Typewriter",
    "summary": "逐字敲击输出配合高频闪烁方块光标，完美契合 AI Prompt 演示与悬疑叙事。",
    "palette": [
      "#080E14",
      "#101B26",
      "#10B981",
      "#38BDF8"
    ],
    "tags": [
      "打字机",
      "代码",
      "AI演示",
      "字幕"
    ],
    "useCases": [
      "Prompt 演示",
      "悬疑时间地点字幕",
      "极客科普"
    ],
    "animKind": "typewriter",
    "defaultDuration": 1.2,
    "defaultEasingId": "linear-steady",
    "agentConfig": "按固定节拍逐字符截断显示文本，末尾紧跟 500ms 周期闪烁的实心竖块光标，建议搭配清脆机械键盘音效。",
    "videoPrompt": "crisp terminal typewriter text reveal character by character with blinking solid block cursor, tech documentary overlay",
    "remotionHint": "使用 text.slice(0, Math.floor(progress * text.length)) 配合 frame % 15 闪烁光标。"
  },
  {
    "id": "motion-042",
    "code": "No.042",
    "category": "motion",
    "subCategory": "文字与排版",
    "nameZh": "Mask Reveal 遮罩揭幕",
    "nameEn": "Clip-Path Mask Reveal",
    "summary": "文字或画面在不可见裁切线内自下而上优雅浮出，电影片头最常用的高级克制动效。",
    "palette": [
      "#0E1117",
      "#171C26",
      "#E6B86A",
      "#F8FAFC"
    ],
    "tags": [
      "遮罩",
      "高级感",
      "电影片头",
      "极简"
    ],
    "useCases": [
      "高端品牌片头",
      "章节大标题",
      "人物金句"
    ],
    "animKind": "mask-reveal",
    "defaultDuration": 0.8,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "外层 overflow:hidden 裁切容器，内层文字从 translateY(110%) 沿 cubic-bezier(0.16, 1, 0.3, 1) 平滑浮出至 0%。",
    "videoPrompt": "refined invisible mask reveal where clean typography glides upward from a sharp baseline clip, luxury editorial motion",
    "remotionHint": "父级设 overflow: hidden，子级仅做 translateY(105% -> 0%)，无需额外 opacity 淡入更显高级。"
  },
  {
    "id": "motion-043",
    "code": "No.043",
    "category": "motion",
    "subCategory": "转场与结构",
    "nameZh": "Split Screen 分屏滑切",
    "nameEn": "Dynamic Split Screen",
    "summary": "画幅沿中缝果断对半劈开呈现左右对比，前后反差、优劣拆解一秒看懂。",
    "palette": [
      "#0F131C",
      "#1A2233",
      "#38BDF8",
      "#F43F5E"
    ],
    "tags": [
      "分屏",
      "对比",
      "结构",
      "评测"
    ],
    "useCases": [
      "新旧方案对比",
      "A/B 评测",
      "误区 vs 正确做法"
    ],
    "animKind": "split-screen",
    "defaultDuration": 0.7,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "双色块从左右两侧高速对向滑入锁合中线，中间亮起 2px 对比分割线与 VS 徽章。",
    "videoPrompt": "crisp split-screen comparison wipe dividing frame into two contrasting panels with sharp central divider line",
    "remotionHint": "左右两列分别 translateX(-100% -> 0) 与 (+100% -> 0) 同步汇聚。"
  },
  {
    "id": "motion-044",
    "code": "No.044",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Glitch 故障闪切",
    "nameEn": "RGB Glitch Cut",
    "summary": "3-5 帧高频水平切片错位加 RGB 红青分离，极具赛博朋克破坏感与强转折冲击。",
    "palette": [
      "#090B10",
      "#141824",
      "#22D3EE",
      "#F43F5E"
    ],
    "tags": [
      "故障",
      "RGB",
      "转场",
      "赛博"
    ],
    "useCases": [
      "观点反转",
      "黑科技揭秘",
      "游戏高能转场"
    ],
    "animKind": "glitch-cut",
    "defaultDuration": 0.45,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "在 0.35s 内执行 4 次随机 clip-path 横向切片偏移，同时叠加青(#22D3EE)与红(#F43F5E) 4px 通道错位后瞬间归正。",
    "videoPrompt": "sharp digital RGB glitch slice transition with horizontal signal tear and chromatic channel offset, cyber impact cut",
    "remotionHint": "在关键 6 帧内离散切换 clipPath inset() 与 translateX 抖动偏移。"
  },
  {
    "id": "motion-045",
    "code": "No.045",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Dolly Zoom 希区柯克变焦",
    "nameEn": "Hitchcock Dolly Zoom",
    "summary": "前景主体保持稳定而背景急速拉远或逼近，瞬间制造强烈的心理震撼与宿命压迫感。",
    "palette": [
      "#0C0F16",
      "#171E2C",
      "#E6B86A",
      "#F97316"
    ],
    "tags": [
      "运镜",
      "电影感",
      "震撼",
      "悬疑"
    ],
    "useCases": [
      "惊人真相揭晓",
      "危机转折点",
      "电影解说高潮"
    ],
    "animKind": "dolly-zoom",
    "defaultDuration": 1.4,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "背景层 scale 1.0 -> 1.42 缓推放大，前景主体反向微缩 1.04 -> 0.96，产生强烈空间透视畸变感。",
    "videoPrompt": "dramatic Hitchcock dolly zoom vertigo camera effect, background expanding rapidly while foreground subject holds steady",
    "remotionHint": "双图层反向缩放插值，背景叠加微弱径向模糊强化纵深速度。"
  },
  {
    "id": "motion-046",
    "code": "No.046",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Rack Focus 焦点虚实切换",
    "nameEn": "Cinematic Rack Focus",
    "summary": "模拟大光圈电影镜头拉焦，前景失焦虚化而背景主体渐入锐利，优雅引导观众视线。",
    "palette": [
      "#0D1017",
      "#181E2B",
      "#E6B86A",
      "#94A3B8"
    ],
    "tags": [
      "虚实",
      "拉焦",
      "景深",
      "高级转场"
    ],
    "useCases": [
      "双主体切换",
      "引入新话题",
      "纪录片质感"
    ],
    "animKind": "rack-focus",
    "defaultDuration": 1,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "旧元素 blur(0 -> 8px) 且 opacity 1 -> 0.35，同时新焦点元素 blur(10px -> 0px) 且 scale 0.96 -> 1.0 清晰对焦。",
    "videoPrompt": "shallow depth of field cinema rack focus pull shifting crisp sharpness from background element to foreground title",
    "remotionHint": "用 filter: blur() 与透明度交叉淡变，模拟电影定焦镜头跟焦手感。"
  },
  {
    "id": "motion-047",
    "code": "No.047",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Parallax 多层视差",
    "nameEn": "Multi-Layer Parallax",
    "summary": "远、中、近三层元素以不同速率漂移，把平面图文瞬间变成有空气感与纵深的立体舞台。",
    "palette": [
      "#0B111C",
      "#142033",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "视差",
      "立体感",
      "高级包装",
      "空间"
    ],
    "useCases": [
      "网页/UI 展示",
      "人物海报动起来",
      "长图解说"
    ],
    "animKind": "parallax",
    "defaultDuration": 1.5,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "背景网格移速 0.3x、中景卡片 0.7x、前景标签 1.25x 同向平滑微漂，配合轻微 3D 透视倾角。",
    "videoPrompt": "smooth 2.5D multi-layer parallax camera glide, foreground middleground and background floating at distinct depth speeds",
    "remotionHint": "以同一进度变量 p 分别乘以不同系数（8px / 22px / 40px）驱动三层位移。"
  },
  {
    "id": "motion-048",
    "code": "No.048",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Whip Pan 甩镜转场",
    "nameEn": "Fast Whip Pan",
    "summary": "镜头高速横向甩动并伴随强烈水平运动模糊，干脆利落地衔接两个高节奏场景。",
    "palette": [
      "#0D1017",
      "#19202F",
      "#38BDF8",
      "#FACC15"
    ],
    "tags": [
      "甩镜",
      "快节奏",
      "转场",
      "Vlog"
    ],
    "useCases": [
      "快节奏切换观点",
      "多案例串烧",
      "Vlog 场景转场"
    ],
    "animKind": "whip-pan",
    "defaultDuration": 0.45,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "旧画面极速左甩出画(-120%)并附加横向拉伸模糊，新画面自右侧(+120%)带余速刹停至中心。",
    "videoPrompt": "high-energy whip pan horizontal camera swing transition with directional motion blur and snappy landing",
    "remotionHint": "中段峰值速度处叠加 scaleX(1.18) 与轻微 blur(4px) 强化高速甩镜视觉。"
  },
  {
    "id": "motion-049",
    "code": "No.049",
    "category": "motion",
    "subCategory": "转场与结构",
    "nameZh": "Ink Bleed 晕染展开",
    "nameEn": "Organic Ink Bleed",
    "summary": "如同墨滴落入宣纸般由中心向四周有机晕开揭幕，充满东方诗意与手工温度。",
    "palette": [
      "#13151A",
      "#1E222B",
      "#E6B86A",
      "#F4F2EC"
    ],
    "tags": [
      "晕染",
      "水墨",
      "柔和",
      "人文"
    ],
    "useCases": [
      "文化叙事",
      "情感章节开场",
      "旅行片头"
    ],
    "animKind": "ink-bleed",
    "defaultDuration": 1.15,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "采用径向圆形遮罩 clip-path: circle(0% -> 140% at 50% 50%) 柔和扩张，伴随轻微柔边扩散光晕。",
    "videoPrompt": "organic watercolor ink bleed reveal expanding smoothly from center across textured paper canvas, poetic transition",
    "remotionHint": "使用 clipPath circle 扩张叠加柔和径向渐变压边。"
  },
  {
    "id": "motion-050",
    "code": "No.050",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Card Fan 扇形摊牌",
    "nameEn": "Deck Card Fan-out",
    "summary": "多张信息卡如扑克牌般以底部为轴扇形优雅展开，最适合多方案、多维度并列呈现。",
    "palette": [
      "#0E121B",
      "#181F30",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "卡片",
      "扇形",
      "多点并列",
      "创意"
    ],
    "useCases": [
      "3 个核心方法",
      "多款工具盘点",
      "案例合集展示"
    ],
    "animKind": "card-fan",
    "defaultDuration": 0.85,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "3 张叠放卡片围绕底部锚点同步旋转展开至 -12° / 0° / +12°，同时水平拉开间距并抬升中间主卡。",
    "videoPrompt": "tactile deck of visual cards fanning out smoothly like playing cards from a central pivot with layered drop shadows",
    "remotionHint": "设置 transformOrigin: \"50% 120%\"，按索引映射旋转角 [-14, 0, 14]deg。"
  },
  {
    "id": "motion-051",
    "code": "No.051",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Red Stamp 印章砸落",
    "nameEn": "Heavy Stamp Slam",
    "summary": "印章从高空 2.2 倍重重砸落画面并触发轻微震屏，结论盖棺定论或避坑打假极爽。",
    "palette": [
      "#141112",
      "#221B1D",
      "#EF4444",
      "#FCA5A5"
    ],
    "tags": [
      "印章",
      "砸落",
      "打假",
      "结论"
    ],
    "useCases": [
      "辟谣/打假",
      "核心结论盖章",
      "避坑警告"
    ],
    "animKind": "red-stamp",
    "defaultDuration": 0.45,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "倾斜 -10° 印章框从 scale(2.3) opacity(0) 在 0.22s 内砸落至 scale(1)，触底瞬间触发 2 帧 3px 画面微震。",
    "videoPrompt": "bold red rubber stamp slamming down heavily onto document with subtle camera impact shake, authoritative verdict graphic",
    "remotionHint": "前半段急加速缩放到 1.0，着陆后叠加 4 帧衰减正弦震动。"
  },
  {
    "id": "motion-052",
    "code": "No.052",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Highlight Sweep 荧光笔划重点",
    "nameEn": "Marker Highlight Sweep",
    "summary": "半透明荧光色块自左向右一气呵成涂过关键词底背，像读书划重点一样自然抓眼。",
    "palette": [
      "#12141A",
      "#1B1F29",
      "#FACC15",
      "#F8FAFC"
    ],
    "tags": [
      "荧光笔",
      "划重点",
      "金句",
      "论文解读"
    ],
    "useCases": [
      "文章截图划重点",
      "口播关键词强调",
      "读书笔记"
    ],
    "animKind": "highlight-sweep",
    "defaultDuration": 0.65,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "关键词底层荧光色带 scaleX(0 -> 1) 锚定左侧平滑扫出，可微倾 -1.5° 增添真实马克笔笔触感。",
    "videoPrompt": "translucent yellow highlighter marker sweeping briskly from left to right behind key sentence, documentary text callout",
    "remotionHint": "使用 transformOrigin: \"left center\" 配合 scaleX 插值，文字置顶 z-index。"
  },
  {
    "id": "motion-053",
    "code": "No.053",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Lower Third 人物信息条",
    "nameEn": "Broadcast Lower Third",
    "summary": "广电级左下角双层信息条：竖向色条先立起，主副标题错峰滑出，专业访谈标配。",
    "palette": [
      "#0B0F17",
      "#151C2A",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "信息条",
      "人物介绍",
      "访谈",
      "专业"
    ],
    "useCases": [
      "嘉宾头衔介绍",
      "地名时间注释",
      "知识点小标题"
    ],
    "animKind": "lower-third",
    "defaultDuration": 0.75,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "左侧 4px 暖金竖条先自上而下展开，随后姓名与头衔双行从裁切线内向右错峰 120ms 滑出。",
    "videoPrompt": "clean broadcast studio lower-third name bar, vertical accent pillar expanding first followed by staggered title and subtitle reveal",
    "remotionHint": "分两段时序：0-8 帧竖条 scaleY(0->1)，6-20 帧双行文字 clip 滑出。"
  },
  {
    "id": "motion-054",
    "code": "No.054",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Callout Line 指针引线标注",
    "nameEn": "Tech Callout Pointer",
    "summary": "呼吸锚点亮起后折线引出参数标签框，数码拆解、画面细节指认与架构图解神器。",
    "palette": [
      "#090E16",
      "#121B2B",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "引线",
      "标注",
      "数码评测",
      "拆解"
    ],
    "useCases": [
      "硬件细节标注",
      "界面功能指引",
      "结构拆解"
    ],
    "animKind": "callout-line",
    "defaultDuration": 0.8,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "目标圆点脉冲亮起，SVG 折线通过 strokeDashoffset 绘制延伸，末端同步弹出等宽参数标注铭牌。",
    "videoPrompt": "precision HUD callout pointer line drawing from glowing anchor dot to sleek technical specification tag, hardware explainer motion",
    "remotionHint": "SVG polyline 设 pathLength=1，驱动 strokeDashoffset 从 1 走到 0。"
  },
  {
    "id": "motion-055",
    "code": "No.055",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Progress Ticker 章节进度条",
    "nameEn": "Chapter Progress Bar",
    "summary": "顶部或底部极简分段进度条与当前章节高亮指示，大幅提升长视频完播率与结构感。",
    "palette": [
      "#0A0D14",
      "#141926",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "进度条",
      "章节",
      "长视频",
      "结构"
    ],
    "useCases": [
      "长视频章节导航",
      "倒计时条",
      "步骤拆解"
    ],
    "animKind": "progress-ticker",
    "defaultDuration": 1.6,
    "defaultEasingId": "linear-steady",
    "agentConfig": "等分 4 段细进度轨道，当前章节高亮暖金填充平滑推进，激活节点放大并显示章节名。",
    "videoPrompt": "minimalist segmented chapter progress bar advancing smoothly across top of frame with active chapter indicator",
    "remotionHint": "基于当前 frame / durationInFrames 线性驱动进度条宽度百分比。"
  },
  {
    "id": "motion-056",
    "code": "No.056",
    "category": "motion",
    "subCategory": "数据与标注",
    "nameZh": "Waveform 声波律动",
    "nameEn": "Audio Reactive Waveform",
    "summary": "多频段柱状声波随人声或节拍实时起伏，播客切片、金句语音条与音乐推荐必备。",
    "palette": [
      "#0A0F1A",
      "#131D30",
      "#38BDF8",
      "#A855F7"
    ],
    "tags": [
      "声波",
      "播客",
      "音频",
      "音乐"
    ],
    "useCases": [
      "播客金句视频",
      "电话录音配画面",
      "BGM 氛围装饰"
    ],
    "animKind": "waveform",
    "defaultDuration": 1,
    "defaultEasingId": "linear-steady",
    "agentConfig": "16 根圆角声波柱以错相正弦波叠加随机包络实时伸缩，中频段最高，电光青到紫渐变发光。",
    "videoPrompt": "sleek audio reactive equalizer waveform bars pulsing rhythmically in cyan and violet gradient, modern podcast audiogram",
    "remotionHint": "在 Remotion 中可接 visualizeAudio()，网页预览用多频率 sin 组合驱动 scaleY。"
  },
  {
    "id": "motion-057",
    "code": "No.057",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "3D Flip 立体翻转",
    "nameEn": "3D Perspective Flip",
    "summary": "卡片在真实透视空间绕 Y 轴或 X 轴利落翻转 180°，正反面切换极具空间爽感。",
    "palette": [
      "#0D111B",
      "#182033",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "3D",
      "翻转",
      "反差",
      "卡片"
    ],
    "useCases": [
      "表面 vs 本质反转",
      "问答翻牌",
      "版本对比"
    ],
    "animKind": "flip-3d",
    "defaultDuration": 0.8,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "设置 perspective: 1000px，卡片绕 Y 轴从 rotateY(-88deg) 翻转至 0deg，伴随动态高光扫过表面。",
    "videoPrompt": "crisp 3D perspective card flip rotating smoothly around vertical axis with subtle specular sheen across surface",
    "remotionHint": "父级设 perspective(900px)，rotateY 配合轻微 scale(0.92 -> 1) 增强空间感。"
  },
  {
    "id": "motion-058",
    "code": "No.058",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Zoom Punch 节奏重音推镜",
    "nameEn": "Beat Zoom Punch",
    "summary": "精准卡住重音节拍瞬间猛推 1.18 倍再缓慢回吐，口播提神与音乐卡点极度上头。",
    "palette": [
      "#0B0D14",
      "#161A26",
      "#F43F5E",
      "#FACC15"
    ],
    "tags": [
      "推镜",
      "卡点",
      "口播提神",
      "节奏"
    ],
    "useCases": [
      "口播重音强调",
      "BGM 鼓点卡点",
      "搞笑吐槽"
    ],
    "animKind": "zoom-punch",
    "defaultDuration": 0.4,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "在 0.12s 内画面急速 scale(1 -> 1.18) 冲击，随后 0.28s 缓释回落至 1.0，可配合微弱边缘色散。",
    "videoPrompt": "punchy beat-synced zoom-in camera impact snapping sharply forward and settling cleanly back, high-retention creator edit",
    "remotionHint": "短促急推 4 帧后用 expo-out 缓慢收回，完美契合重鼓点。"
  },
  {
    "id": "motion-059",
    "code": "No.059",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Black Flash 暗 3 帧转折",
    "nameEn": "3-Frame Black Flash",
    "summary": "经典电影剪辑呼吸手法：干脆切黑 3 帧制造瞬时真空，随后引爆下一幕核心信息。",
    "palette": [
      "#050608",
      "#12151E",
      "#FFFFFF",
      "#E6B86A"
    ],
    "tags": [
      "闪黑",
      "留白呼吸",
      "电影剪辑",
      "大转折"
    ],
    "useCases": [
      "情绪陡转",
      "揭晓终极答案",
      "预告片节奏呼吸"
    ],
    "animKind": "black-flash",
    "defaultDuration": 0.6,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "画面亮度瞬间归零保持 100ms（约 3 帧黑场），随即以 1.04x -> 1.0 高对比亮起新标题。",
    "videoPrompt": "dramatic 3-frame dip-to-black flash cut creating sharp rhythmic pause before unveiling crisp bold title card",
    "remotionHint": "在时间轴中间插入 3 帧纯黑遮罩层，衔接强音效反转效果极佳。"
  },
  {
    "id": "motion-060",
    "code": "No.060",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Floating Tag 漂浮挂签",
    "nameEn": "Zero-G Floating Tag",
    "summary": "标签卡片如失重般缓慢上下轻浮伴随细微摇摆，让静态画面立刻拥有呼吸生命力。",
    "palette": [
      "#0C111C",
      "#162033",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "漂浮",
      "呼吸感",
      "挂签",
      "轻盈"
    ],
    "useCases": [
      "画面角标常驻",
      "情绪关键词挂件",
      "知识卡片待机"
    ],
    "animKind": "floating-tag",
    "defaultDuration": 2,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "以 2.6s 周期执行 translateY(-6px <-> +6px) 与 rotate(-1.5deg <-> +1.5deg) 无缝往复浮动。",
    "videoPrompt": "gentle zero-gravity floating tag card bobbing softly with subtle pendulum tilt and ambient shadow breathing",
    "remotionHint": "使用 Math.sin(frame / 18) 驱动垂直漂移，天然首尾无缝循环。"
  },
  {
    "id": "motion-061",
    "code": "No.061",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Elastic Slide 橡胶抽屉滑入",
    "nameEn": "Elastic Drawer Slide",
    "summary": "元素伴随微妙横向挤压拉伸自侧边抽拉而出，流畅丝滑且富有卡通物理弹性。",
    "palette": [
      "#0D121D",
      "#182133",
      "#A855F7",
      "#38BDF8"
    ],
    "tags": [
      "抽屉",
      "滑入",
      "弹性",
      "侧边栏"
    ],
    "useCases": [
      "侧边要点面板",
      "补充注释弹出",
      "步骤条展开"
    ],
    "animKind": "elastic-slide",
    "defaultDuration": 0.65,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "侧边滑入时附加 skewX(-6deg -> 2deg -> 0deg) 速度倾斜形变，赋予动效饱满弹性。",
    "videoPrompt": "snappy elastic side-drawer slide with subtle velocity skew deformation snapping cleanly into alignment",
    "remotionHint": "同步插值 translateX 与 skewX，速度越快倾角越明显，停稳归零。"
  },
  {
    "id": "motion-062",
    "code": "No.062",
    "category": "motion",
    "subCategory": "转场与结构",
    "nameZh": "Stagger List 阶梯错峰清单",
    "nameEn": "Staggered List Cascade",
    "summary": "多条要点以 80ms 黄金间隔自上而下瀑布般依次滑出，信息吸收零负担。",
    "palette": [
      "#0C1018",
      "#161E2E",
      "#E6B86A",
      "#34D399"
    ],
    "tags": [
      "清单",
      "错峰",
      "干货总结",
      "高频"
    ],
    "useCases": [
      "三步法/五要点总结",
      "避坑清单",
      "功能列表"
    ],
    "animKind": "stagger-list",
    "defaultDuration": 0.9,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "列表项逐条延迟 0.08s 触发 translateY(18px -> 0) 与 opacity(0 -> 1)，左侧序号同步点亮。",
    "videoPrompt": "clean cascading staggered list reveal with rhythmic 80ms offset between bullet items, high-clarity educational UI",
    "remotionHint": "每项用 delay = index * 5 帧独立调用 spring，形成丝滑波浪感。"
  },
  {
    "id": "motion-063",
    "code": "No.063",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Orbit Ring 环绕轨道动效",
    "nameEn": "Orbital Telemetry Ring",
    "summary": "多层同心刻度环与节点沿椭圆轨道匀速反旋，自带精密仪器与 AI 系统运行感。",
    "palette": [
      "#070D16",
      "#0F1B2D",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "轨道",
      "科技",
      "AI核心",
      "循环背景"
    ],
    "useCases": [
      "AI 原理图解",
      "生态系统关系",
      "科技片头背景"
    ],
    "animKind": "orbit-ring",
    "defaultDuration": 2,
    "defaultEasingId": "linear-steady",
    "agentConfig": "外环虚线顺时针 360° 匀速旋转，内环实线弧逆时针旋转，轨道光点持续巡航。",
    "videoPrompt": "precision counter-rotating orbital HUD rings with glowing satellite nodes, futuristic AI core visualization",
    "remotionHint": "SVG 圆形 strokeDasharray 配合线性角度插值 (frame * 1.5)deg。"
  },
  {
    "id": "motion-064",
    "code": "No.064",
    "category": "motion",
    "subCategory": "转场与结构",
    "nameZh": "Curtain Wipe 幕布擦除转场",
    "nameEn": "Dual Curtain Wipe",
    "summary": "主题色块幕布如舞台拉幕般疾速横扫全屏，干净利落地完成章节切换。",
    "palette": [
      "#0C0F16",
      "#171C28",
      "#E6B86A",
      "#111827"
    ],
    "tags": [
      "幕布",
      "转场",
      "章节切换",
      "利落"
    ],
    "useCases": [
      "大章节转场",
      "品牌片尾",
      "主题切换"
    ],
    "animKind": "curtain-wipe",
    "defaultDuration": 0.75,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "双层错峰色块（暖金先导 + 深黑主幕）自左向右高速扫过画幅并随即揭开新画面。",
    "videoPrompt": "sleek dual-layer color block curtain wipe sweeping crisply across screen to reveal fresh scene, modern editorial transition",
    "remotionHint": "先导色条宽度领先主幕 4 帧，制造丰富的节奏层次。"
  },
  {
    "id": "motion-065",
    "code": "No.065",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Shutter Snap 快门定格",
    "nameEn": "Camera Shutter Snap",
    "summary": "模拟单反机械快门一开一合配合瞬间高光闪白与对焦框锁定，定格高光瞬间。",
    "palette": [
      "#0B0D12",
      "#171B24",
      "#FFFFFF",
      "#E6B86A"
    ],
    "tags": [
      "快门",
      "摄影",
      "定格",
      "瞬间"
    ],
    "useCases": [
      "人物高光定格",
      "旅拍切换",
      "证据截图展示"
    ],
    "animKind": "shutter-snap",
    "defaultDuration": 0.5,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "上下快门叶片 80ms 内闭合再弹开，伴随 1 帧纯白闪光与四角对焦框亮起。",
    "videoPrompt": "crisp mechanical DSLR camera shutter snap with brief bright flash and autofocus bracket lock-on",
    "remotionHint": "上下黑色叶片 height 0 -> 50% -> 0，配合四角对焦框微缩锁定。"
  },
  {
    "id": "motion-066",
    "code": "No.066",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Morph Badge 胶囊变形展开",
    "nameEn": "Pill Morph Expansion",
    "summary": "灵动岛式圆点先弹性拉长为胶囊，再顺滑展开为完整信息卡，极具现代苹果生态质感。",
    "palette": [
      "#0A0D14",
      "#161C2B",
      "#38BDF8",
      "#F8FAFC"
    ],
    "tags": [
      "灵动岛",
      "变形",
      "现代UI",
      "提示框"
    ],
    "useCases": [
      "通知提示弹出",
      "AI 状态切换",
      "产品功能演示"
    ],
    "animKind": "morph-badge",
    "defaultDuration": 0.7,
    "defaultEasingId": "elastic-overshoot",
    "agentConfig": "初始圆点(24px)弹性拉宽至胶囊(180px)，随后圆角收拢并显现内部图标与核心文字。",
    "videoPrompt": "Dynamic Island style smooth pill morphing from compact dot into wide sleek status badge with spring physics",
    "remotionHint": "用 spring 驱动 width 与 borderRadius，待展开过半再淡入文字。"
  },
  {
    "id": "motion-067",
    "code": "No.067",
    "category": "motion",
    "subCategory": "文字与排版",
    "nameZh": "Ticker Marquee 跑马灯滚带",
    "nameEn": "Infinite Ticker Marquee",
    "summary": "无缝循环流动的关键词滚带，自带潮流杂志、股市快讯与发布会现场氛围。",
    "palette": [
      "#0C0E14",
      "#171B26",
      "#E6B86A",
      "#0A0C10"
    ],
    "tags": [
      "跑马灯",
      "滚动字幕",
      "潮流",
      "氛围条"
    ],
    "useCases": [
      "底部资讯条",
      "潮流片头背景",
      "关键词氛围循环"
    ],
    "animKind": "ticker-marquee",
    "defaultDuration": 2,
    "defaultEasingId": "linear-steady",
    "agentConfig": "双份首尾相接词条沿 X 轴以恒定速度无限左移，可用高对比色带配菱形分隔符。",
    "videoPrompt": "seamless infinite horizontal kinetic marquee ticker tape scrolling bold uppercase keywords smoothly across frame",
    "remotionHint": "复制两份相同内容，线性 translateX(0% -> -50%) 实现零跳帧循环。"
  },
  {
    "id": "motion-068",
    "code": "No.068",
    "category": "motion",
    "subCategory": "文字与排版",
    "nameZh": "Split-Flap 机场翻页牌",
    "nameEn": "Mechanical Split-Flap",
    "summary": "经典机械翻页时钟与机场时刻表质感，字符上下折叠翻动切换，复古又高级。",
    "palette": [
      "#101216",
      "#1C2028",
      "#F8FAFC",
      "#E6B86A"
    ],
    "tags": [
      "翻页牌",
      "机械",
      "复古",
      "时间地名"
    ],
    "useCases": [
      "城市/年份切换",
      "倒计时",
      "行程播报"
    ],
    "animKind": "split-flap",
    "defaultDuration": 0.75,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "单字深灰机械卡片带水平中缝线，上半片绕 X 轴向下翻折 -90° 切换至新字符。",
    "videoPrompt": "mechanical vintage airport split-flap display board flipping digits and letters briskly with crisp horizontal seam",
    "remotionHint": "把卡片切分为上下半区，上半区做 rotateX(0 -> -90deg) 翻折动画。"
  },
  {
    "id": "motion-069",
    "code": "No.069",
    "category": "motion",
    "subCategory": "入场与弹性",
    "nameZh": "Magnetic Pull 磁吸归位",
    "nameEn": "Magnetic Snap-to-Grid",
    "summary": "零散标签如受磁力吸引般从四周向中心迅速吸附对齐，形成规整卡片矩阵。",
    "palette": [
      "#0B0F19",
      "#151D30",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "磁吸",
      "汇聚",
      "整理",
      "方法论"
    ],
    "useCases": [
      "概念归类整合",
      "工具箱收拢",
      "结论汇聚"
    ],
    "animKind": "magnetic-pull",
    "defaultDuration": 0.8,
    "defaultEasingId": "smooth-decel",
    "agentConfig": "4 个散落角块从外围偏移坐标高速向中心网格点聚拢，咬合瞬间亮起边框高光。",
    "videoPrompt": "scattered modular UI tiles snapping magnetically into a tight aligned grid with subtle edge flash on lock",
    "remotionHint": "每个子块从各自外围偏移向量插值归零，末段加速吸附感强。"
  },
  {
    "id": "motion-070",
    "code": "No.070",
    "category": "motion",
    "subCategory": "节奏与转场",
    "nameZh": "Shake Impact 重击震屏",
    "nameEn": "Camera Impact Shake",
    "summary": "高频短促衰减震动模拟重物落地或重低音冲击，瞬间把情绪张力拉满。",
    "palette": [
      "#130D0E",
      "#211618",
      "#F97316",
      "#EF4444"
    ],
    "tags": [
      "震屏",
      "冲击",
      "高燃",
      "警示"
    ],
    "useCases": [
      "惊人数据砸出",
      "情绪爆发点",
      "游戏暴击"
    ],
    "animKind": "shake-impact",
    "defaultDuration": 0.45,
    "defaultEasingId": "snappy-cut",
    "agentConfig": "在 0.35s 内按衰减包络执行 X/Y ±7px 与 ±1.5deg 随机微震，同时边框闪现警示红橙。",
    "videoPrompt": "intense damped camera impact shake triggered by heavy kinetic title slam, high-energy action motion graphic",
    "remotionHint": "使用 Math.sin(frame * 2.5) * Math.exp(-frame / 6) * 10 计算衰减位移。"
  },
  {
    "id": "motion-071",
    "code": "No.071",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Zoom-out Reveal 拉远见全貌",
    "nameEn": "Pull-Back Macro Reveal",
    "summary": "镜头从微距特写平稳拉远展现完整架构或全局地图，常用于「跳出来看本质」叙事。",
    "palette": [
      "#0B0F17",
      "#151D2B",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "拉远",
      "全局视角",
      "架构",
      "升华"
    ],
    "useCases": [
      "系统全景展示",
      "结尾升华",
      "从细节切回全局"
    ],
    "animKind": "zoom-out-reveal",
    "defaultDuration": 1.25,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "画面从 scale(1.45) 平缓拉远至 scale(1.0)，外围辅助网格与注释框随视野扩大渐显。",
    "videoPrompt": "smooth cinematic camera pull-back zooming out from close detail to reveal full structured diagram and context",
    "remotionHint": "scale(1.45 -> 1.0) 配外圈元素延迟淡入，空间开阔感极强。"
  },
  {
    "id": "motion-072",
    "code": "No.072",
    "category": "motion",
    "subCategory": "运镜与景深",
    "nameZh": "Spotlight Pan 聚光扫视",
    "nameEn": "Spotlight Sweep Pan",
    "summary": "一道清晰光束自左向右横扫暗场文字与图表，被照亮处瞬间提亮清晰，神秘又聚焦。",
    "palette": [
      "#07090E",
      "#111622",
      "#E6B86A",
      "#FFFFFF"
    ],
    "tags": [
      "扫光",
      "聚焦",
      "悬疑",
      "高级"
    ],
    "useCases": [
      "黑底文字高亮",
      "产品轮廓揭示",
      "高端片头"
    ],
    "animKind": "spotlight-pan",
    "defaultDuration": 1.3,
    "defaultEasingId": "cinema-drift",
    "agentConfig": "暗场文字底层保持 35% 亮度，径向高亮聚光灯沿 X 轴从 -20% 缓扫至 120%，所过之处全亮。",
    "videoPrompt": "sleek moving spotlight beam sweeping slowly across dark obsidian typography, illuminating metallic edges in its path",
    "remotionHint": "通过动态移动 radial-gradient 遮罩中心点驱动扫光效果。"
  }
];
