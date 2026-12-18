import { AtlasCard } from '../types';

export const LIGHTING_DATA: AtlasCard[] = [
  {
    "id": "lighting-073",
    "code": "No.073",
    "category": "lighting",
    "subCategory": "轮廓与棚拍",
    "nameZh": "Rim Light 轮廓背光",
    "nameEn": "Studio Rim Backlight",
    "summary": "在暗黑主体边缘勾勒出一圈利落的暖金或电光青背光，瞬间把前景从背景中剥离出来。",
    "palette": [
      "#090B10",
      "#131824",
      "#38BDF8",
      "#E6B86A"
    ],
    "tags": [
      "轮廓光",
      "立体感",
      "暗黑高级",
      "人物卡片"
    ],
    "useCases": [
      "暗黑 UI 卡片",
      "科技产品展示",
      "人物剪影片头"
    ],
    "fxKind": "rim-light",
    "agentConfig": "主体边缘叠加双侧高光描边（左上暖金 #E6B86A 35% + 右下电光青 #38BDF8 35%）与微弱外发光晕。",
    "videoPrompt": "dramatic studio rim backlight tracing crisp glowing cyan and warm gold edges around dark subject, sculptural depth",
    "remotionHint": "用双层 radial-gradient 边界高光与内描边模拟背光溢边。"
  },
  {
    "id": "lighting-074",
    "code": "No.074",
    "category": "lighting",
    "subCategory": "光束与空间",
    "nameZh": "Volumetric Beam 丁达尔光束",
    "nameEn": "Volumetric Tyndall Beams",
    "summary": "斜射入画面的柔和体积光柱自带空气厚度，瞬间营造神圣、宏大与电影剧场氛围。",
    "palette": [
      "#0A0D14",
      "#141B29",
      "#E6B86A",
      "#FEF3C7"
    ],
    "tags": [
      "丁达尔效应",
      "体积光",
      "电影感",
      "宏大"
    ],
    "useCases": [
      "史诗开场",
      "思想升华金句",
      "纪录片片头"
    ],
    "fxKind": "volumetric-beam",
    "agentConfig": "从左上角 -18° 投射 2-3 道半透明锥形暖金光束(mix-blend-mode: screen)，光强缓慢呼吸起伏。",
    "videoPrompt": "cinematic volumetric Tyndall light beams slanting diagonally through atmospheric studio haze, warm golden rays",
    "remotionHint": "斜置锥形线性渐变层叠加 blur(18px) 与缓慢透明度呼吸。"
  },
  {
    "id": "lighting-075",
    "code": "No.075",
    "category": "lighting",
    "subCategory": "光影纹理",
    "nameZh": "Window Shadow 百叶窗斜影",
    "nameEn": "Venetian Blinds Shadow",
    "summary": "午后阳光穿过百叶窗投射出的斜向条纹光影，极具文艺电影、人文访谈与时间流逝感。",
    "palette": [
      "#181411",
      "#2B231D",
      "#F5D0A9",
      "#D97706"
    ],
    "tags": [
      "百叶窗",
      "午后阳光",
      "文艺",
      "人文"
    ],
    "useCases": [
      "播客/访谈背景",
      "读书治愈系",
      "复古叙事"
    ],
    "fxKind": "window-shadow",
    "agentConfig": "叠加 -25° 倾斜重复明暗条纹遮罩（柔和羽化边缘），并随时间极缓平移模拟日影移动。",
    "videoPrompt": "warm afternoon sunlight casting soft diagonal Venetian blind shadows across textured wall, nostalgic indie film mood",
    "remotionHint": "repeating-linear-gradient(-25deg) 配 blur(6px) 与慢速 backgroundPosition 位移。"
  },
  {
    "id": "lighting-076",
    "code": "No.076",
    "category": "lighting",
    "subCategory": "镜头光学",
    "nameZh": "Anamorphic Flare 变形宽银幕拉丝光斑",
    "nameEn": "Anamorphic Lens Flare",
    "summary": "经典科幻大片横贯画面的电光青水平拉丝炫光，科技发布与转场瞬间提升电影身价。",
    "palette": [
      "#070A12",
      "#101829",
      "#38BDF8",
      "#E0F2FE"
    ],
    "tags": [
      "拉丝光斑",
      "变形宽银幕",
      "科幻",
      "大片"
    ],
    "useCases": [
      "科技产品亮眼瞬间",
      "Logo 揭示",
      "科幻转场"
    ],
    "fxKind": "anamorphic-flare",
    "agentConfig": "水平细长高斯光带(#38BDF8 -> #FFFFFF -> #38BDF8)横贯中轴，中心带高亮核心光斑并缓慢横移。",
    "videoPrompt": "iconic sci-fi blue horizontal anamorphic lens flare streaking cleanly across dark cinema frame, J.J. Abrams movie polish",
    "remotionHint": "使用 screen 混合模式的水平极扁径向渐变条做微幅左右滑移。"
  },
  {
    "id": "lighting-077",
    "code": "No.077",
    "category": "lighting",
    "subCategory": "霓虹与赛博",
    "nameZh": "Neon Cyber Glow 双色霓虹辉光",
    "nameEn": "Dual Neon Cyber Glow",
    "summary": "品红与电光青对角溢色环境光相互交织，暗场瞬间焕发赛博都市与前沿 AI 活力。",
    "palette": [
      "#090A14",
      "#14162B",
      "#EC4899",
      "#22D3EE"
    ],
    "tags": [
      "霓虹",
      "双色光",
      "赛博",
      "夜景"
    ],
    "useCases": [
      "AI 工具展示",
      "夜店/潮流剪辑",
      "科技话题"
    ],
    "fxKind": "neon-cyber-glow",
    "agentConfig": "左下角品红(#EC4899)与右上角电光青(#22D3EE)双环境光球交错扩散，前景卡片边沿承接彩色反光。",
    "videoPrompt": "atmospheric dual-tone magenta and cyan neon ambient bounce lighting glowing softly on dark cyber surfaces",
    "remotionHint": "对角放置两个大半径低透明度径向渐变球，反向缓慢呼吸。"
  },
  {
    "id": "lighting-078",
    "code": "No.078",
    "category": "lighting",
    "subCategory": "胶片与模拟",
    "nameZh": "Film Grain & Halation 胶片颗粒与红晕",
    "nameEn": "35mm Grain & Halation",
    "summary": "真实银盐胶片微细颗粒叠加强光边缘微妙红橙光晕，一秒祛除生硬的廉价数码味。",
    "palette": [
      "#13100E",
      "#211B18",
      "#F59E0B",
      "#EF4444"
    ],
    "tags": [
      "胶片颗粒",
      "红晕",
      "去数码味",
      "电影感"
    ],
    "useCases": [
      "任何想提升质感的片子",
      "胶片旅拍",
      "人文故事"
    ],
    "fxKind": "film-grain-halation",
    "agentConfig": "全屏叠加 8% 细腻动态噪点纹理，高光文字外缘附加 6px 柔和琥珀红(#EF4444 35%)红晕扩散。",
    "videoPrompt": "authentic 35mm analog film grain texture paired with subtle warm red-orange halation blooming around bright highlights",
    "remotionHint": "SVG feTurbulence 噪点层高频微移 + 高亮元素暖红 textShadow。"
  },
  {
    "id": "lighting-079",
    "code": "No.079",
    "category": "lighting",
    "subCategory": "轮廓与棚拍",
    "nameZh": "Softbox Studio 柔光箱棚拍",
    "nameEn": "Overhead Studio Softbox",
    "summary": "顶部均匀柔和的商业影棚柔光漫反射，明暗过渡极致细腻，高端数码评测与极简商业首选。",
    "palette": [
      "#0E1117",
      "#1B212E",
      "#F8FAFC",
      "#94A3B8"
    ],
    "tags": [
      "棚拍",
      "柔光",
      "商业质感",
      "干净"
    ],
    "useCases": [
      "数码产品开箱",
      "极简商业包装",
      "专业教程"
    ],
    "fxKind": "softbox-studio",
    "agentConfig": "顶部居中宽幅椭圆柔光漫射(#FFFFFF 18% -> transparent)，下方配柔和地面接触阴影。",
    "videoPrompt": "clean commercial photography overhead softbox lighting casting smooth gentle top-down falloff on matte studio backdrop",
    "remotionHint": "顶部椭圆径向渐变叠加轻微亮度渐变，干净不抢主体。"
  },
  {
    "id": "lighting-080",
    "code": "No.080",
    "category": "lighting",
    "subCategory": "镜头光学",
    "nameZh": "Vignette Focus 电影暗角聚光",
    "nameEn": "Cinematic Vignette Focus",
    "summary": "四周自然压暗将视觉能量牢牢锁在画心，最省力却最有效的电影级聚焦光影。",
    "palette": [
      "#080A0F",
      "#141824",
      "#E6B86A",
      "#64748B"
    ],
    "tags": [
      "暗角",
      "聚焦",
      "电影感",
      "万能"
    ],
    "useCases": [
      "单点金句卡片",
      "人物访谈聚焦",
      "悬疑叙事"
    ],
    "fxKind": "vignette-focus",
    "agentConfig": "使用径向暗角 radial-gradient(circle, transparent 42%, rgba(0,0,0,0.78) 100%) 强化中心视线凝聚。",
    "videoPrompt": "subtle natural optical lens vignette darkening frame corners smoothly to focus viewer attention onto center subject",
    "remotionHint": "最顶层叠加 pointerEvents: none 的径向暗角层。"
  },
  {
    "id": "lighting-081",
    "code": "No.081",
    "category": "lighting",
    "subCategory": "光束与空间",
    "nameZh": "Golden Hour 黄金时刻暖光",
    "nameEn": "Golden Hour Warmth",
    "summary": "日落前 30 分钟蜂蜜般温暖的侧逆光晕，自带治愈、希望与回忆滤镜。",
    "palette": [
      "#1A120B",
      "#2E1F14",
      "#FBBF24",
      "#F97316"
    ],
    "tags": [
      "黄金时刻",
      "暖光",
      "治愈",
      "回忆"
    ],
    "useCases": [
      "情感独白",
      "旅行 Vlog",
      "年度回顾"
    ],
    "fxKind": "golden-hour",
    "agentConfig": "右侧边角溢出浓郁琥珀金(#FBBF24)与晚霞橙(#F97316)暖光晕，轻度包裹画面暗部。",
    "videoPrompt": "lush golden hour sunset glow spilling warm honey amber lens bloom from side edge, nostalgic emotional atmosphere",
    "remotionHint": "使用 screen 混合模式的暖橙径向光晕在右上/右侧缓慢脉动。"
  },
  {
    "id": "lighting-082",
    "code": "No.082",
    "category": "lighting",
    "subCategory": "镜头光学",
    "nameZh": "Chromatic Aberration 色散边缘",
    "nameEn": "Optical Chromatic Fringe",
    "summary": "老式大光圈镜头边缘的细微红蓝紫光学色散，给锐利数字画面注入复古光学灵魂。",
    "palette": [
      "#0B0D14",
      "#161A26",
      "#F43F5E",
      "#38BDF8"
    ],
    "tags": [
      "色散",
      "光学",
      "潮流",
      "复古"
    ],
    "useCases": [
      "潮流时尚",
      "电子音乐",
      "科技反转"
    ],
    "fxKind": "chromatic-aberration",
    "agentConfig": "画幅边缘与核心文字附加 ±1.5px 红青色差描边，中心保持锐利、越靠边缘色散越明显。",
    "videoPrompt": "subtle optical lens chromatic aberration with delicate red and cyan color fringing around high-contrast edges",
    "remotionHint": "通过多层半透明红/青 drop-shadow 反向微移 1.5px 实现。"
  },
  {
    "id": "lighting-083",
    "code": "No.083",
    "category": "lighting",
    "subCategory": "胶片与模拟",
    "nameZh": "Scanlines CRT 扫描线氛围",
    "nameEn": "CRT Phosphor Scanlines",
    "summary": "老式显像管细腻水平扫描线与微微荧光余晖，极客、复古科幻与游戏内容点睛之笔。",
    "palette": [
      "#070D0B",
      "#101F1A",
      "#10B981",
      "#38BDF8"
    ],
    "tags": [
      "扫描线",
      "CRT",
      "复古科技",
      "极客"
    ],
    "useCases": [
      "代码演示",
      "怀旧游戏",
      "黑客/AI 题材"
    ],
    "fxKind": "crt-scanlines",
    "agentConfig": "叠加 3px 周期水平半透明暗扫描线与一条缓慢向下滑落的亮荧光刷新光带。",
    "videoPrompt": "retro CRT monitor fine horizontal phosphor scanlines with gentle rolling refresh bar and subtle screen glow",
    "remotionHint": "repeating-linear-gradient 固定扫描线 + 单条垂直匀速循环扫线。"
  },
  {
    "id": "lighting-084",
    "code": "No.084",
    "category": "lighting",
    "subCategory": "光束与空间",
    "nameZh": "Dust Motes 空气浮尘光斑",
    "nameEn": "Floating Dust Bokeh",
    "summary": "光束中缓缓漂浮的柔焦微尘与金色散景光斑，让画面瞬间拥有真实空气与电影呼吸感。",
    "palette": [
      "#0D0E12",
      "#191B24",
      "#FDE68A",
      "#E6B86A"
    ],
    "tags": [
      "浮尘",
      "散景",
      "空气感",
      "浪漫"
    ],
    "useCases": [
      "书房/纪录片",
      "情感金句",
      "悬疑揭秘"
    ],
    "fxKind": "dust-motes",
    "agentConfig": "散布 12-18 枚大小与模糊度各异的暖金微粒，以不同相位缓慢斜向上漂移并闪烁。",
    "videoPrompt": "delicate sunlit dust motes and soft golden bokeh particles drifting lazily through dark cinema air",
    "remotionHint": "确定性伪随机生成 16 个微粒坐标，按正弦轨迹缓慢上浮循环。"
  },
  {
    "id": "lighting-085",
    "code": "No.085",
    "category": "lighting",
    "subCategory": "镜头光学",
    "nameZh": "Prism Refraction 棱镜色散",
    "nameEn": "Crystal Prism Rainbow",
    "summary": "水晶三棱镜折射出的柔和彩虹光晕掠过画角，充满艺术实验感与梦幻高级美学。",
    "palette": [
      "#0D0F18",
      "#171B2C",
      "#C084FC",
      "#38BDF8"
    ],
    "tags": [
      "棱镜",
      "彩虹光",
      "艺术",
      "梦幻"
    ],
    "useCases": [
      "美学赏析",
      "音乐/时尚",
      "创意片头"
    ],
    "fxKind": "prism-refraction",
    "agentConfig": "对角叠加柔和粉-金-青-紫多色谱折射光斑，随时间轻缓摇曳变幻。",
    "videoPrompt": "ethereal glass prism rainbow light leak refracting delicate spectrum bands across dark minimalist frame",
    "remotionHint": "用多色 conic/linear 渐变配合 blur(24px) 与 screen 混合模式缓慢漂移。"
  },
  {
    "id": "lighting-086",
    "code": "No.086",
    "category": "lighting",
    "subCategory": "光影纹理",
    "nameZh": "Noir Chiaroscuro 黑色电影明暗",
    "nameEn": "Film Noir Chiaroscuro",
    "summary": "高反差强对比斜切明暗分割，一半深邃纯黑、一半锐利冷白，戏剧冲突张力拉满。",
    "palette": [
      "#060709",
      "#14171F",
      "#F8FAFC",
      "#94A3B8"
    ],
    "tags": [
      "黑色电影",
      "强对比",
      "悬疑",
      "戏剧感"
    ],
    "useCases": [
      "悬疑推理",
      "深度人物剖析",
      "商业暗战"
    ],
    "fxKind": "noir-chiaroscuro",
    "agentConfig": "沿 125° 斜线将画幅切分为高反差强光区与深暗阴影区，营造经典黑色电影心理压迫。",
    "videoPrompt": "classic film noir chiaroscuro high-contrast diagonal shadow lighting slicing dramatically across moody monochrome scene",
    "remotionHint": "硬边羽化 8% 的斜切明暗渐变遮罩，对比度拉高。"
  },
  {
    "id": "lighting-087",
    "code": "No.087",
    "category": "lighting",
    "subCategory": "霓虹与赛博",
    "nameZh": "Cyber Grid Scan 科技网格扫描",
    "nameEn": "Telemetry Grid Scanner",
    "summary": "电光青激光扫描线定期自上而下掠过精密网格，激活隐藏数据节点的科技仪式感。",
    "palette": [
      "#060C14",
      "#0D1B2A",
      "#38BDF8",
      "#2DD4BF"
    ],
    "tags": [
      "扫描",
      "激光",
      "AI分析",
      "雷达"
    ],
    "useCases": [
      "AI 诊断演示",
      "系统体检",
      "硬核拆解"
    ],
    "fxKind": "cyber-grid-scan",
    "agentConfig": "2px 高亮青色激光扫描线拖带 40px 渐隐尾迹自上而下周期性扫过整个画布。",
    "videoPrompt": "sleek cyan laser scanner beam sweeping vertically down dark telemetry grid with luminous fading trail, AI diagnostic UI",
    "remotionHint": "单条带向上渐隐拖尾的亮线沿 Y 轴周期匀速扫过。"
  },
  {
    "id": "lighting-088",
    "code": "No.088",
    "category": "lighting",
    "subCategory": "胶片与模拟",
    "nameZh": "Warm Paper Grain 暖纸肌理光",
    "nameEn": "Tactile Paper Warm Glow",
    "summary": "温润台灯漫反射叠加细腻手抄纸纹理，柔和护眼且充满书房人文阅读温度。",
    "palette": [
      "#241E18",
      "#332B23",
      "#F5EFE6",
      "#D99B52"
    ],
    "tags": [
      "纸纹",
      "暖灯",
      "书房",
      "护眼"
    ],
    "useCases": [
      "知识科普",
      "读书分享",
      "文字卡片包装"
    ],
    "fxKind": "warm-paper-grain",
    "agentConfig": "左上角暖台灯色温(3200K)柔和漫射叠加细腻纸质颗粒，让冷硬图文瞬间温和亲切。",
    "videoPrompt": "cozy desk lamp warm light washing softly across fine tactile archival paper grain texture, scholarly calm ambiance",
    "remotionHint": "暖黄径向漫光叠加 6% 细颗粒滤镜，极适合搭配浅色或纸质风格卡。"
  },
  {
    "id": "lighting-089",
    "code": "No.089",
    "category": "lighting",
    "subCategory": "光束与空间",
    "nameZh": "Cold Sci-Fi Mist 冷调科幻雾效",
    "nameEn": "Cryo Sci-Fi Atmosphere",
    "summary": "深海冰蓝与冷银薄雾在画底缓缓流淌，打造冷峻、克制、面向未来的硬核科幻氛围。",
    "palette": [
      "#050B14",
      "#0C1A2E",
      "#7DD3FC",
      "#38BDF8"
    ],
    "tags": [
      "冷雾",
      "科幻",
      "深空",
      "未来"
    ],
    "useCases": [
      "前沿科技预测",
      "宇宙科普",
      "AI 大模型评测"
    ],
    "fxKind": "cold-scifi-mist",
    "agentConfig": "画底铺设多层半透明冰蓝(#7DD3FC 18%)流雾缓慢横向漂移，整体色温偏冷 6500K。",
    "videoPrompt": "cool atmospheric cryo blue sci-fi mist drifting gently along bottom of dark futuristic frame, sleek cold cinema tone",
    "remotionHint": "底部两层错速横向飘移的冰蓝柔焦椭圆形成呼吸薄雾。"
  },
  {
    "id": "lighting-090",
    "code": "No.090",
    "category": "lighting",
    "subCategory": "轮廓与棚拍",
    "nameZh": "Spotlight Track 舞台追光",
    "nameEn": "Stage Follow Spotlight",
    "summary": "剧场圆锥追光灯精准锁定舞台核心并随节奏轻微游走，自带发布会与脱口秀主角光环。",
    "palette": [
      "#090B10",
      "#141824",
      "#FDE68A",
      "#E6B86A"
    ],
    "tags": [
      "追光",
      "舞台",
      "发布会",
      "主角感"
    ],
    "useCases": [
      "重磅发布",
      "人物金句登场",
      "年度演讲"
    ],
    "fxKind": "spotlight-track",
    "agentConfig": "顶部单束聚光锥体向下投射清晰椭圆光池，在画心小幅缓慢巡游锁定主体。",
    "videoPrompt": "dramatic theater stage follow spotlight casting bright warm cone beam onto center podium in dark auditorium",
    "remotionHint": "顶部圆锥渐变光束微幅摆动，底部配柔和椭圆光斑。"
  }
];
