import { AtlasCard } from '../types';

export const STYLES_DATA: AtlasCard[] = [
  {
    "id": "style-001",
    "code": "No.001",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "暖纸钢笔挂签",
    "nameEn": "Warm Paper Ink Tag",
    "summary": "米白棉纸肌理配钢笔细线边框与手写批注感，极具人文温度与读书笔记质感。",
    "era": "1980s",
    "palette": [
      "#F4EFE6",
      "#EAE2D3",
      "#231F1B",
      "#B85D3B"
    ],
    "tags": [
      "纸质",
      "人文",
      "手账",
      "知识科普",
      "口播包装"
    ],
    "useCases": [
      "人文科普",
      "书评影评",
      "个人Vlog金句"
    ],
    "visualKind": "paper-tag",
    "typography": "思源宋体 + 手写细体标注",
    "texture": "300g 暖白棉纸纤维颗粒 + 0.75px 钢笔线框",
    "agentConfig": "视觉采用米白棉纸底色(#F4EFE6)，主体卡片带细腻纸纹与钢笔细线框(#231F1B)，重点词用砖红印泥色(#B85D3B)圈注或下划线，整体留白不少于35%。",
    "videoPrompt": "warm cream cotton paper texture background, minimalist fountain pen ink line tag, editorial book note aesthetic, terracotta red accent highlight, tactile craft motion graphics, 4k clean composition",
    "remotionHint": "使用米白纸纹噪点层叠加 1px 实线挂签卡片，配合顶部小圆孔与细绳微摆动画。"
  },
  {
    "id": "style-002",
    "code": "No.002",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "Riso 油墨小报",
    "nameEn": "Risograph Ink Zine",
    "summary": "荧光红与钴蓝双色套印错位、网点颗粒感拉满的独立印刷小报风格。",
    "era": "1980s",
    "palette": [
      "#F7F3E9",
      "#ECE5D5",
      "#0047AB",
      "#FF4D4D"
    ],
    "tags": [
      "印刷",
      "网点",
      "复古潮酷",
      "独立出版"
    ],
    "useCases": [
      "文化评论",
      "设计科普",
      "潮玩开箱"
    ],
    "visualKind": "riso-zine",
    "typography": "粗黑体 + 复古等宽编号",
    "texture": "半调网点叠印 + 2px 专色套印偏移",
    "agentConfig": "采用 Risograph 专色套印视觉：米白纸底(#F7F3E9)上叠加钴蓝(#0047AB)与荧光红(#FF4D4D)正片叠底，文字与图形保留 2px 印刷错位和细密网点。",
    "videoPrompt": "risograph print zine aesthetic, cobalt blue and fluorescent coral red overprint halftone dots on off-white paper, slight ink misregistration, indie graphic design motion",
    "remotionHint": "双层文字分别设置 blue/red 与 mixBlendMode: multiply，错位 2px 并加低频抖动。"
  },
  {
    "id": "style-003",
    "code": "No.003",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "复古报纸头版",
    "nameEn": "Vintage Broadsheet Front",
    "summary": "多栏分栏线、大号衬线报头与黑白新闻照片框，适合深度商业与历史叙事。",
    "era": "1930s",
    "palette": [
      "#EAE4D7",
      "#DFD8C8",
      "#1A1917",
      "#8B2626"
    ],
    "tags": [
      "报纸",
      "历史",
      "商业财经",
      "权威感"
    ],
    "useCases": [
      "商业案例拆解",
      "历史事件复盘",
      "新闻快评"
    ],
    "visualKind": "newspaper",
    "typography": "高对比粗衬线报头 + 紧凑报刊正文",
    "texture": "微黄新闻纸肌理 + 双细线分栏分隔",
    "agentConfig": "仿 20 世纪中叶大报头版排布：泛黄新闻纸底(#EAE4D7)、顶部双横线报头、粗衬线大标题配暗红突发标签(#8B2626)，分栏严谨。",
    "videoPrompt": "vintage newspaper broadsheet layout, aged newsprint paper texture, bold serif headline, column divider rules, classic documentary investigative motion graphics",
    "remotionHint": "构建顶部报头区与三栏分割线，重点段落用荧光黄或暗红框局部高亮放大。"
  },
  {
    "id": "style-004",
    "code": "No.004",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "瑞士国际网格",
    "nameEn": "Swiss International Grid",
    "summary": "严苛模数网格、无衬线大标题与非对称大留白，纯粹克制的现代主义信息美学。",
    "era": "1950s",
    "palette": [
      "#F5F5F2",
      "#E5E5E0",
      "#111111",
      "#E5231F"
    ],
    "tags": [
      "极简",
      "瑞士风",
      "网格",
      "高信息密度"
    ],
    "useCases": [
      "产品发布会",
      "设计教程",
      "方法论拆解"
    ],
    "visualKind": "swiss-grid",
    "typography": "Helvetica / Inter 粗无衬线 + 左对齐严格基线",
    "texture": "精密 12 列细网格线 + 纯色色块",
    "agentConfig": "瑞士国际主义风格：白灰底(#F5F5F2)配显性细网格线，纯黑(#111111)巨型无衬线标题左对齐，用单一瑞士红(#E5231F)色块作为视觉锚点。",
    "videoPrompt": "Swiss international typographic style, strict modular grid lines, bold grotesque sans-serif typography, pure black and Swiss red accent on clean off-white, precision motion design",
    "remotionHint": "以 CSS Grid 显性 1px 网格线打底，元素按网格单元逐格揭幕。"
  },
  {
    "id": "style-005",
    "code": "No.005",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "卷宗档案卡",
    "nameEn": "Classified Case Dossier",
    "summary": "牛皮纸文件夹标签、机密红章与打字机编号，营造探案调查与深度揭秘张力。",
    "era": "1960s",
    "palette": [
      "#D8C7A8",
      "#C7B38E",
      "#1E1B18",
      "#B91C1C"
    ],
    "tags": [
      "档案",
      "悬疑",
      "调查报道",
      "牛皮纸"
    ],
    "useCases": [
      "悬疑故事",
      "行业内幕揭秘",
      "人物档案"
    ],
    "visualKind": "dossier",
    "typography": "打字机等宽字体 + 粗体印章字体",
    "texture": "牛皮档案纸折痕 + 回形针与红印章",
    "agentConfig": "牛皮纸档案袋配色(#D8C7A8)，顶部带标签耳，等宽字体标注 CASE ID，核心关键词叠加半透明机密红章(#B91C1C)与黑条涂黑揭秘动效。",
    "videoPrompt": "top secret manila folder dossier aesthetic, typewriter monospace text, red classified rubber stamp, redacted black bars, investigative documentary graphics",
    "remotionHint": "用带斜切耳标的牛皮纸卡片 + 黑色遮罩条滑开揭示关键词。"
  },
  {
    "id": "style-006",
    "code": "No.006",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "千禧 Y2K 金属",
    "nameEn": "Y2K Liquid Chrome",
    "summary": "液态镀铬银、酸性电光紫与星芒贴纸，自带千禧年前卫未来主义与潮流张力。",
    "era": "2000s",
    "palette": [
      "#0B0A14",
      "#1A162B",
      "#E2E8F0",
      "#A855F7"
    ],
    "tags": [
      "Y2K",
      "金属",
      "潮流",
      "音乐娱乐"
    ],
    "useCases": [
      "音乐剪辑",
      "时尚穿搭",
      "潮牌宣传"
    ],
    "visualKind": "y2k-chrome",
    "typography": "宽体未来感无衬线 + 像素装饰字符",
    "texture": "液态银高光渐变 + 十字星芒与椭圆轨道线",
    "agentConfig": "千禧年 Y2K 视觉：深空黑紫底(#0B0A14)，镀铬银渐变字体与金属胶囊框，点缀酸性紫(#A855F7)与锐利四角星芒。",
    "videoPrompt": "Y2K liquid chrome metallic aesthetic, futuristic silver gradient typography, neon acid purple glow, orbital wireframes and star sparkles on deep obsidian background",
    "remotionHint": "使用线性多段银白渐变文字 + 旋转椭圆 SVG 轨道与星芒闪烁。"
  },
  {
    "id": "style-007",
    "code": "No.007",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "VHS 磁带噪点",
    "nameEn": "VHS Analog Tape",
    "summary": "模拟录影带时间戳、RGB 轻微色偏与磁带拉丝扫描线，浓烈 90 年代怀旧氛围。",
    "era": "1990s",
    "palette": [
      "#101218",
      "#1C202B",
      "#E5E7EB",
      "#22D3EE"
    ],
    "tags": [
      "VHS",
      "复古",
      "怀旧",
      "录影带"
    ],
    "useCases": [
      "怀旧回忆杀",
      "Lo-fi 音乐",
      "复古游戏"
    ],
    "visualKind": "vhs-tape",
    "typography": "OSD 录像机等宽像素字（PLAY ▶ / REC ●）",
    "texture": "水平磁带追踪噪点条 + 轻微 RGB 错位",
    "agentConfig": "模拟 VHS 录像机画面：深灰蓝底(#101218)，左上角 PLAY ▶ 与右下角时间码，文字附带 1.5px 青红 RGB 色散及柔和扫描线。",
    "videoPrompt": "retro 1990s VHS camcorder OSD overlay, analog tape noise, subtle RGB chromatic shift, scanlines, nostalgic home video aesthetic",
    "remotionHint": "左上角固定 PLAY/SP 标识，叠加微弱水平滚动扫描条和 textShadow 红青偏移。"
  },
  {
    "id": "style-008",
    "code": "No.008",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "Kodak 电影胶片",
    "nameEn": "Kodak 35mm Cinema",
    "summary": "35mm 胶片齿孔边框、暖橙暗部色调与细腻胶片颗粒，高级影院叙事质感。",
    "era": "1970s",
    "palette": [
      "#14110F",
      "#231D19",
      "#F5E6D3",
      "#E88B3A"
    ],
    "tags": [
      "胶片",
      "电影感",
      "旅拍",
      "叙事"
    ],
    "useCases": [
      "旅行短片",
      "电影解说",
      "情感独白"
    ],
    "visualKind": "kodak-film",
    "typography": "胶片边码等宽橙字 + 优雅细衬线字幕",
    "texture": "35mm 胶片齿孔边框 + 胶片暖颗粒与微红晕",
    "agentConfig": "35mm 柯达胶片画幅：深棕黑底(#14110F)配上下/左右胶片齿孔与橙色 KODAK 400 边码(#E88B3A)，字幕采用电影宽银幕留白排版。",
    "videoPrompt": "Kodak 35mm film strip frame with sprocket holes, warm amber halation, fine analog cinema grain, golden orange film edge code, cinematic documentary title card",
    "remotionHint": "左右绘制 35mm 齿孔列，叠加琥珀色边缘光晕与柔和胶片颗粒层。"
  },
  {
    "id": "style-009",
    "code": "No.009",
    "category": "style",
    "subCategory": "科技与暗黑",
    "nameZh": "赛博霓虹终端",
    "nameEn": "Cyberpunk CLI Terminal",
    "summary": "极客命令行窗口、荧光绿/电光青数据流与切角 HUD 边框，硬核技术感拉满。",
    "era": "2010s",
    "palette": [
      "#060B10",
      "#0D1721",
      "#38BDF8",
      "#10B981"
    ],
    "tags": [
      "极客",
      "终端",
      "AI技术",
      "HUD"
    ],
    "useCases": [
      "AI 教程",
      "编程开发",
      "网络安全科普"
    ],
    "visualKind": "cyber-terminal",
    "typography": "JetBrains Mono 等宽代码字体",
    "texture": "切角 HUD 框线 + 微弱终端荧光辉光",
    "agentConfig": "硬核赛博终端风格：深渊青黑(#060B10)，等宽字体配命令行提示符 \">_\"，用荧光绿(#10B981)与电光青(#38BDF8)高亮状态码与指标。",
    "videoPrompt": "futuristic cyberpunk terminal HUD UI, dark teal-black canvas, glowing cyan and emerald monospace code, chamfered corner brackets, high-tech AI motion graphics",
    "remotionHint": "带切角边框的终端窗口，配合光标闪烁与命令行打字输出效果。"
  },
  {
    "id": "style-010",
    "code": "No.010",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "包豪斯几何",
    "nameEn": "Bauhaus Primary Geometry",
    "summary": "红黄蓝三原色与圆、方、三角纯粹几何构图，先锋现代设计史经典视觉。",
    "era": "1920s",
    "palette": [
      "#F2EDE2",
      "#E5DEC9",
      "#161616",
      "#D93829"
    ],
    "tags": [
      "包豪斯",
      "几何",
      "艺术设计",
      "撞色"
    ],
    "useCases": [
      "设计史科普",
      "创意提案",
      "品牌片头"
    ],
    "visualKind": "bauhaus",
    "typography": "几何无衬线粗体（Futura 气质）",
    "texture": "哑光海报纸底 + 纯粹几何色块拼接",
    "agentConfig": "1920s 包豪斯构成主义：暖米海报纸底(#F2EDE2)，纯黑(#161616)文字与红(#D93829)/黄(#EAB308)/蓝(#1D4ED8)基础几何形块精密咬合。",
    "videoPrompt": "1920s Bauhaus modernist poster design, primary red yellow blue geometric circles and triangles on warm cream paper, bold geometric sans typography, clean kinetic art",
    "remotionHint": "用红圆、黄三角、蓝矩形做旋转与滑入拼接，形成结构感片头。"
  },
  {
    "id": "style-011",
    "code": "No.011",
    "category": "style",
    "subCategory": "现代与数字",
    "nameZh": "液态玻璃拟态",
    "nameEn": "Liquid Glassmorphism",
    "summary": "高透磨砂玻璃卡片、流体光晕背景与细腻高光描边，现代旗舰级产品发布会质感。",
    "era": "2020s",
    "palette": [
      "#090D18",
      "#151E32",
      "#F8FAFC",
      "#60A5FA"
    ],
    "tags": [
      "毛玻璃",
      "高级感",
      "UI展示",
      "科技产品"
    ],
    "useCases": [
      "SaaS 产品演示",
      "App 评测",
      "年度总结"
    ],
    "visualKind": "liquid-glass",
    "typography": "SF Pro / Inter 细腻无衬线字重层级",
    "texture": "backdrop-blur 磨砂层 + 1px 顶部渐变高光描边",
    "agentConfig": "现代液态玻璃风格：深邃夜空底(#090D18)飘动柔和蓝紫流体光斑，前景为半透明磨砂玻璃卡(rgba 12%)配精致 1px 高光边框。",
    "videoPrompt": "sleek Apple-inspired liquid glassmorphism UI card, frosted translucent glass with crisp specular top border, glowing cobalt and cyan aurora orbs behind, ultra-modern product motion",
    "remotionHint": "背景放置两枚缓动径向光球，前景卡片用半透明白边与模糊滤镜。"
  },
  {
    "id": "style-012",
    "code": "No.012",
    "category": "style",
    "subCategory": "现代与数字",
    "nameZh": "极简苹果白场",
    "nameEn": "Cupertino Pure White",
    "summary": "极致克制的纯白空间、超大字重对比与柔和弥散投影，让核心卖点一目了然。",
    "era": "2020s",
    "palette": [
      "#FFFFFF",
      "#F5F5F7",
      "#1D1D1F",
      "#0071E3"
    ],
    "tags": [
      "极简",
      "白场",
      "科技评测",
      "发布会"
    ],
    "useCases": [
      "数码评测",
      "新品发布",
      "极简口播"
    ],
    "visualKind": "apple-minimal",
    "typography": "紧凑字距粗黑无衬线 + 浅灰副标",
    "texture": "纯白画布 + 极柔和多层弥散阴影",
    "agentConfig": "极简白场美学：纯白(#FFFFFF)与浅钛灰(#F5F5F7)卡片，深炭黑(#1D1D1F)大标题收紧字距，仅用一抹科技蓝(#0071E3)点缀关键数据。",
    "videoPrompt": "ultra-clean minimalist white keynote studio aesthetic, crisp dark charcoal bold typography, soft diffused shadow bento cards, subtle royal blue accent, premium tech presentation",
    "remotionHint": "采用 Bento 网格圆角白卡配极轻投影，文字做优雅的缓入上浮。"
  },
  {
    "id": "style-013",
    "code": "No.013",
    "category": "style",
    "subCategory": "现代与数字",
    "nameZh": "3D 黏土糖果",
    "nameEn": "Soft 3D Clay Candy",
    "summary": "圆润充气感黏土胶囊、柔和马卡龙配色与内阴影立体质感，亲和力与网感十足。",
    "era": "2020s",
    "palette": [
      "#FFF7F2",
      "#FFE8DC",
      "#2D2235",
      "#FF6B9D"
    ],
    "tags": [
      "3D黏土",
      "可爱",
      "生活方式",
      "爆款网感"
    ],
    "useCases": [
      "好物分享",
      "生活方式",
      "泛知识轻科普"
    ],
    "visualKind": "clay-3d",
    "typography": "圆体粗黑字 + 糖果色胶囊标签",
    "texture": "双层内外阴影模拟充气软黏土立体感",
    "agentConfig": "软萌 3D 黏土风：奶油粉白底(#FFF7F2)，大圆角(28px)充气感卡片配明亮左上高光与柔和粉紫内阴影，主色用蜜桃粉(#FF6B9D)与薄荷绿。",
    "videoPrompt": "playful 3D soft claymorphism UI aesthetic, puffy rounded pastel candy cards, soft inner highlight and ambient occlusion shadows, friendly lifestyle motion graphics",
    "remotionHint": "利用多层 boxShadow（外投影 + 左上白内光 + 右下暗内光）做出 3D 软糖质感。"
  },
  {
    "id": "style-014",
    "code": "No.014",
    "category": "style",
    "subCategory": "艺术与插画",
    "nameZh": "浮世绘版画",
    "nameEn": "Ukiyo-e Woodblock Print",
    "summary": "靛蓝、朱砂与宣纸米黄传统木刻版画配色，搭配海浪云纹与竖排印章落款。",
    "era": "1850s",
    "palette": [
      "#EFE6D0",
      "#E2D4B7",
      "#1B3B5A",
      "#C84B31"
    ],
    "tags": [
      "东方美学",
      "版画",
      "国风",
      "文化叙事"
    ],
    "useCases": [
      "传统文化",
      "艺术赏析",
      "茶道美食"
    ],
    "visualKind": "ukiyoe",
    "typography": "典雅宋体 + 竖排朱砂方章",
    "texture": "木刻版画宣纸纹 + 靛蓝波浪线描",
    "agentConfig": "传统浮世绘/木刻版画视觉：宣纸暖黄底(#EFE6D0)，普鲁士靛蓝(#1B3B5A)主结构配朱砂红(#C84B31)方印，融入波浪曲线与竖排题签。",
    "videoPrompt": "traditional ukiyo-e woodblock print graphic style, Prussian indigo blue and vermilion red on aged washi paper, stylized wave curves, red hanko seal stamp, cultural documentary motion",
    "remotionHint": "绘制双层靛蓝波浪曲线慢速起伏，右侧配竖排题签与红色方章。"
  },
  {
    "id": "style-015",
    "code": "No.015",
    "category": "style",
    "subCategory": "艺术与插画",
    "nameZh": "黑白日漫网点",
    "nameEn": "Manga Halftone Panel",
    "summary": "高反差纯黑白分镜框、速度线与网点纸背景，自带二次元热血冲击力。",
    "era": "1990s",
    "palette": [
      "#FAFAFA",
      "#E5E5E5",
      "#0D0D0D",
      "#EF4444"
    ],
    "tags": [
      "日漫",
      "网点",
      "热血",
      "高冲击力"
    ],
    "useCases": [
      "动漫杂谈",
      "游戏高燃",
      "反转吐槽"
    ],
    "visualKind": "manga-halftone",
    "typography": "超粗倾斜黑体 + 拟声词描边字",
    "texture": "45度网点纸背景 + 粗黑分镜斜切框",
    "agentConfig": "日漫黑白分镜风：纯白底铺设网点纸纹理，3px 纯黑粗分镜斜框配集中速度线，仅在关键拟声词或重点标注使用高饱和冲击红(#EF4444)。",
    "videoPrompt": "Japanese monochrome manga comic panel aesthetic, bold ink borders, radial speed lines, screentone halftone dots, dramatic red impact accent, dynamic kinetic frame",
    "remotionHint": "斜切漫画格边框 + 放射状速度线高频微颤，文字带硬边黑描边。"
  },
  {
    "id": "style-016",
    "code": "No.016",
    "category": "style",
    "subCategory": "科技与暗黑",
    "nameZh": "科技蓝图线框",
    "nameEn": "Architectural Blueprint",
    "summary": "经典工程晒图深蓝底、精密坐标刻度与白色工程尺寸标注线，专业硬核感满分。",
    "era": "1940s",
    "palette": [
      "#0B2545",
      "#13315C",
      "#E0F2FE",
      "#38BDF8"
    ],
    "tags": [
      "蓝图",
      "工程",
      "建筑",
      "硬核科普"
    ],
    "useCases": [
      "硬核科技拆解",
      "机械原理",
      "架构讲解"
    ],
    "visualKind": "blueprint",
    "typography": "工程等宽细线字 + 尺寸箭头标注",
    "texture": "精密 10px/50px 双层蓝图坐标网",
    "agentConfig": "工程晒图蓝图风格：深普鲁士蓝底(#0B2545)配双层白线坐标网，冰白(#E0F2FE)线框图形与尺寸标注箭头，强调精确与结构美。",
    "videoPrompt": "technical architectural blueprint aesthetic, deep cyanotype blue grid background, crisp white CAD wireframe diagrams, dimension callout arrows, engineering explainer motion",
    "remotionHint": "双层坐标网格底 + SVG 虚线绘制动画（strokeDashoffset）勾勒结构线框。"
  },
  {
    "id": "style-017",
    "code": "No.017",
    "category": "style",
    "subCategory": "科技与暗黑",
    "nameZh": "暗黑剪辑室",
    "nameEn": "Dark Editing Suite",
    "summary": "深曜石黑微网格、暖金与电光青双色锚点、时间码刻度尺，MotionDesk 标志性专业质感。",
    "era": "2020s",
    "palette": [
      "#0A0C10",
      "#131720",
      "#E6B86A",
      "#38BDF8"
    ],
    "tags": [
      "剪辑室",
      "暗黑",
      "专业影视",
      "高级感"
    ],
    "useCases": [
      "影视后期教程",
      "创作者品牌",
      "高端商业片"
    ],
    "visualKind": "dark-studio",
    "typography": "Inter 无衬线 + 等宽时间码 TC 00:01:24:08",
    "texture": "微网格底纹 + 顶底剪辑时间轴刻度尺",
    "agentConfig": "高级暗黑剪辑室美学：深曜石黑底(#0A0C10)配微弱 32px 网格，暖金(#E6B86A)主标与电光青(#38BDF8)状态指示，融入时间轴刻度与关键帧菱形。",
    "videoPrompt": "pro dark cinema editing suite UI aesthetic, obsidian black micro-grid, warm editorial gold and electric cyan accents, timeline ruler and keyframe diamonds, luxury motion studio",
    "remotionHint": "顶部渲染移动播放头时间尺，画面四角保留安全框十字准星。"
  },
  {
    "id": "style-018",
    "code": "No.018",
    "category": "style",
    "subCategory": "科技与暗黑",
    "nameZh": "显微科学图谱",
    "nameEn": "Microscopic Lab Atlas",
    "summary": "精密仪器标尺、荧光生物青与数据散点曲线，契合前沿科学与医学硬核科普。",
    "era": "2010s",
    "palette": [
      "#071318",
      "#0E242E",
      "#CCFBF1",
      "#2DD4BF"
    ],
    "tags": [
      "科学",
      "医学",
      "数据",
      "实验室"
    ],
    "useCases": [
      "生物医学科普",
      "前沿科学",
      "论文解读"
    ],
    "visualKind": "micro-science",
    "typography": "冷静几何无衬线 + 科学计数等宽体",
    "texture": "显微镜十字刻度标尺 + 荧光微粒散点",
    "agentConfig": "实验室显微图谱风：深海绿黑底(#071318)，荧光青(#2DD4BF)数据环与显微镜标尺，字号层级克制精准，标注比例尺与样本编号。",
    "videoPrompt": "scientific microscopic lab HUD atlas, deep abyssal teal background, bioluminescent cyan reticle scale bars, clean telemetry readouts, science documentary graphics",
    "remotionHint": "中心圆环刻度缓缓旋转，配比例尺 100um 与微粒漂浮。"
  },
  {
    "id": "style-019",
    "code": "No.019",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "像素街机",
    "nameEn": "8-Bit Arcade Pixel",
    "summary": "硬边像素边框、霓虹高饱和撞色与血条/得分 HUD，趣味感与游戏文化辨识度极强。",
    "era": "1980s",
    "palette": [
      "#120E24",
      "#211A3D",
      "#FACC15",
      "#EC4899"
    ],
    "tags": [
      "像素",
      "游戏",
      "8-Bit",
      "趣味"
    ],
    "useCases": [
      "游戏杂谈",
      "科技趣闻",
      "互动问答"
    ],
    "visualKind": "pixel-arcade",
    "typography": "等宽像素风格字 + SCORE / LV.99 标签",
    "texture": "阶梯硬边像素框 + 点阵星光背景",
    "agentConfig": "经典 8-Bit 街机风格：深紫黑底(#120E24)，无模糊阶梯硬边阴影，亮黄(#FACC15)与品红(#EC4899)高对比撞色，带血条或积分进度格。",
    "videoPrompt": "retro 8-bit arcade pixel art UI frame, crisp stepped pixel borders, vibrant yellow and magenta neon HUD, score bar and level badge, playful gaming motion graphics",
    "remotionHint": "使用 0px 圆角与硬边 offset box-shadow，配合离散步进动画 steps(4)。"
  },
  {
    "id": "style-020",
    "code": "No.020",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "粉笔黑板手绘",
    "nameEn": "Chalkboard Lecture",
    "summary": "哑光墨绿黑板肌理、白色粉笔笔触与手绘虚线箭头，天生适合教学讲解与公式推导。",
    "era": "1970s",
    "palette": [
      "#1C2B24",
      "#263A31",
      "#F3F4EE",
      "#FDE047"
    ],
    "tags": [
      "黑板",
      "教学",
      "手绘",
      "知识讲解"
    ],
    "useCases": [
      "数学物理科普",
      "考研考公课",
      "白板说理"
    ],
    "visualKind": "chalkboard",
    "typography": "手写粉笔体 + 手绘虚线框与箭头",
    "texture": "粉笔灰擦拭痕迹 + 虚线手绘圈注",
    "agentConfig": "经典课堂黑板风：墨绿黑板底(#1C2B24)带柔和粉笔灰雾感，粉笔白(#F3F4EE)正文配亮黄(#FDE047)重点下划线与手绘箭头。",
    "videoPrompt": "classic matte green chalkboard texture with subtle chalk dust smudges, hand-drawn white chalk diagrams and yellow highlight circles, educational explainer animation",
    "remotionHint": "用虚线边框与 SVG 路径描边动画模拟粉笔实时板书。"
  },
  {
    "id": "style-021",
    "code": "No.021",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "新粗野主义撞色",
    "nameEn": "Neo-Brutalist Pop",
    "summary": "3px 纯黑粗描边、4px 硬朗实色偏移投影与高饱和明黄撞色，极强互联网抓眼力。",
    "era": "2020s",
    "palette": [
      "#FEF08A",
      "#FFFFFF",
      "#09090B",
      "#F97316"
    ],
    "tags": [
      "新粗野主义",
      "高点击率",
      "撞色",
      "社媒爆款"
    ],
    "useCases": [
      "短视频封面",
      "热点评论",
      "效率工具推荐"
    ],
    "visualKind": "brutalist",
    "typography": "超粗无衬线标题 + 全大写粗体标签",
    "texture": "纯黑 3px 边框 + 零模糊实色硬阴影",
    "agentConfig": "新粗野主义风格：明黄(#FEF08A)或纯白高对比卡片，所有元素带 3px 纯黑边框与 5px 5px 0 #09090B 硬投影，橙色(#F97316)角标直击痛点。",
    "videoPrompt": "bold neo-brutalist web poster design, bright canary yellow and crisp white cards with thick 3px black borders and hard solid offset shadows, punchy social media motion",
    "remotionHint": "入场时卡片先放大后砸落并同步展开硬边黑阴影。"
  },
  {
    "id": "style-022",
    "code": "No.022",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "装饰艺术鎏金",
    "nameEn": "Art Deco Gatsby Gold",
    "summary": "1920 年代对称折线几何金框、深祖母绿/黑丝绒底与优雅细衬线，奢华典雅仪式感。",
    "era": "1920s",
    "palette": [
      "#0B1315",
      "#132226",
      "#D4AF37",
      "#F6E6B4"
    ],
    "tags": [
      "复古奢华",
      "鎏金",
      "仪式感",
      "人物传记"
    ],
    "useCases": [
      "高端品牌史",
      "奢侈品解析",
      "颁奖典礼"
    ],
    "visualKind": "art-deco",
    "typography": "纤细高挑衬线体 + 宽字距大写英文",
    "texture": "对称阶梯金线框 + 放射扇形装饰角",
    "agentConfig": "Art Deco 鎏金美学：深墨绿黑底(#0B1315)，双层阶梯对称香槟金线框(#D4AF37)，标题字距拉宽至 0.18em，散发典雅剧场气场。",
    "videoPrompt": "1920s Art Deco luxury gold geometric frame, deep emerald obsidian background, symmetrical stepped gold filigree lines, wide-tracked serif title card, Gatsby elegance",
    "remotionHint": "四角对称阶梯金线从中心向四周展开，主标题缓慢淡入并拉宽字距。"
  },
  {
    "id": "style-023",
    "code": "No.023",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "蒸汽波落日网格",
    "nameEn": "Synthwave Sunset Grid",
    "summary": "80 年代复古未来透视激光网格、霓虹洋红与条纹落日，浓烈电子音乐与怀旧科技感。",
    "era": "1980s",
    "palette": [
      "#130824",
      "#261047",
      "#F43F5E",
      "#38BDF8"
    ],
    "tags": [
      "蒸汽波",
      "复古未来",
      "电子音乐",
      "霓虹"
    ],
    "useCases": [
      "音乐视觉",
      "科技史回顾",
      "游戏高光"
    ],
    "visualKind": "vaporwave",
    "typography": "斜体金属渐变字 + 霓虹描边副标",
    "texture": "透视地面激光网格 + 横条纹渐变落日",
    "agentConfig": "Synthwave 复古未来风：深紫夜空(#130824)地平线升起横条纹粉橙落日，下方铺设电光青(#38BDF8)透视前进网格。",
    "videoPrompt": "1980s synthwave vaporwave aesthetic, striped neon sunset over moving cyan perspective laser grid, deep purple night sky, retro-futuristic chrome typography",
    "remotionHint": "透视网格线持续向前滚动，背景圆形落日叠加水平镂空条纹。"
  },
  {
    "id": "style-024",
    "code": "No.024",
    "category": "style",
    "subCategory": "艺术与插画",
    "nameZh": "博物手绘标本",
    "nameEn": "Botanical Specimen Plate",
    "summary": "19 世纪自然博物图鉴排版、拉丁学名斜体标注与鼠尾草绿细框，治愈又知性。",
    "era": "1890s",
    "palette": [
      "#F3EFE4",
      "#E8E1D1",
      "#2F4838",
      "#9C6644"
    ],
    "tags": [
      "自然",
      "博物",
      "治愈",
      "科普"
    ],
    "useCases": [
      "自然地理科普",
      "园艺美食",
      "慢生活 Vlog"
    ],
    "visualKind": "botanical",
    "typography": "优雅细衬线 + 斜体拉丁编号注脚",
    "texture": "复古植物图鉴边框 + 标本编号标签",
    "agentConfig": "古典博物图鉴风：羊皮米纸底(#F3EFE4)，森林鼠尾草绿(#2F4838)细双线边框与植物标本编号 FIG. 04，温润知性。",
    "videoPrompt": "19th century botanical natural history atlas plate, aged ivory paper, sage green fine line borders, italic scientific labels, calm scholarly editorial motion",
    "remotionHint": "优雅双层细框配右下角图注铭牌，淡入柔和自然。"
  },
  {
    "id": "style-025",
    "code": "No.025",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "动能海报大字报",
    "nameEn": "Kinetic Swiss Poster",
    "summary": "铺满画面的巨型压缩无衬线字块与高反差黑白红排布，视觉压迫感与节奏感极强。",
    "era": "2020s",
    "palette": [
      "#0E0E10",
      "#18181B",
      "#FFFFFF",
      "#EF4444"
    ],
    "tags": [
      "大字报",
      "动能排字",
      "预告片",
      "节奏感"
    ],
    "useCases": [
      "开场 3 秒钩子",
      "金句混剪",
      "品牌宣言"
    ],
    "visualKind": "kinetic-poster",
    "typography": "超粗压缩无衬线巨字（撑满 85% 画面）",
    "texture": "高反差纯色背景 + 反向反白高亮条",
    "agentConfig": "动能大字报海报风：纯黑底(#0E0E10)铺满巨型纯白粗体字，核心词以高饱和红底白字(#EF4444)反色切片穿插，行距紧致至 0.92。",
    "videoPrompt": "high-impact kinetic typography poster, massive condensed bold white headlines filling the frame, stark black canvas with crimson red inverted highlight strips, energetic trailer style",
    "remotionHint": "三行大字交错反向水平滑入，中间关键词高亮底色块同步扩张。"
  },
  {
    "id": "style-026",
    "code": "No.026",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "热敏小票清单",
    "nameEn": "Thermal Receipt List",
    "summary": "锯齿边缘便利店热敏纸、虚线分割与条形码，天然适合价格对比、成本拆解与清点盘点。",
    "era": "2000s",
    "palette": [
      "#F4F4F0",
      "#E7E7E0",
      "#1F2937",
      "#6B7280"
    ],
    "tags": [
      "清单",
      "小票",
      "价格拆解",
      "创意包装"
    ],
    "useCases": [
      "消费拆解",
      "年度账单",
      "避坑清单"
    ],
    "visualKind": "receipt-thermal",
    "typography": "点阵等宽打印体 + 底部条形码",
    "texture": "热敏纸微灰质感 + 上下锯齿撕纸边",
    "agentConfig": "便利店热敏小票造型：微灰纸白(#F4F4F0)配上下锯齿边，等宽字左项右价对齐，虚线分隔总计栏，底部附真实感条形码。",
    "videoPrompt": "minimalist thermal store receipt graphic, jagged torn paper top and bottom edges, monospace itemized list with dotted leaders and barcode, clever price breakdown motion",
    "remotionHint": "模拟小票从顶部打印机口逐行吐纸展开，最后打印 TOTAL 与条形码。"
  },
  {
    "id": "style-027",
    "code": "No.027",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "拍立得拼贴手账",
    "nameEn": "Polaroid Collage Scrap",
    "summary": "宽白边拍立得相框、半透明和纸胶带与轻微倾斜叠放，极具亲密回忆与生活感。",
    "era": "1980s",
    "palette": [
      "#EDE6DC",
      "#FFFFFF",
      "#262320",
      "#E07A5F"
    ],
    "tags": [
      "拍立得",
      "拼贴",
      "Vlog",
      "生活感"
    ],
    "useCases": [
      "旅行记录",
      "人物故事",
      "生活碎片"
    ],
    "visualKind": "polaroid-scrap",
    "typography": "底部宽边手写日期体",
    "texture": "拍立得白边相纸 + 斜贴半透明胶带",
    "agentConfig": "拍立得拼贴视觉：暖灰桌面底(#EDE6DC)，倾斜 -3° 的白色拍立得相框顶部贴半透明暖橙胶带(#E07A5F)，底部白边手写日期与短句。",
    "videoPrompt": "nostalgic Polaroid photo frame collage with translucent washi tape on warm textured board, slight natural tilt, handwritten caption below, cozy lifestyle vlog graphics",
    "remotionHint": "卡片带轻微旋转角度弹入落定，顶部胶带微透叠印。"
  },
  {
    "id": "style-028",
    "code": "No.028",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "时尚杂志封面",
    "nameEn": "High-Fashion Editorial",
    "summary": "极高对比度现代衬线刊头、精致细线目录与大片留白，高级审美与时尚人物包装首选。",
    "era": "1990s",
    "palette": [
      "#121113",
      "#1E1C20",
      "#F8F5F0",
      "#D4A373"
    ],
    "tags": [
      "杂志",
      "时尚",
      "高级审美",
      "人物访谈"
    ],
    "useCases": [
      "人物专访",
      "美学分析",
      "品牌大片"
    ],
    "visualKind": "magazine-vogue",
    "typography": "Didot / Bodoni 高对比纤细衬线体",
    "texture": "丝绒哑光黑底 + 极细 0.5px 封面边框线",
    "agentConfig": "时尚大刊封面排版：深炭黑底(#121113)，顶部超大高对比衬线刊头，左右极细刊号与期数标注，香槟金(#D4A373)点缀专题副标。",
    "videoPrompt": "luxury high-fashion magazine editorial cover layout, dramatic high-contrast serif masthead, refined hairline rules, warm champagne gold accents on velvet black, Vogue-inspired motion",
    "remotionHint": "超大衬线标题居中优雅展开，四角配细体期号与条码元信息。"
  },
  {
    "id": "style-029",
    "code": "No.029",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "霓虹港风招牌",
    "nameEn": "Hong Kong Neon Sign",
    "summary": "90 年代香港街头霓虹灯管、翠绿与玫瑰红撞色辉光与繁体竖排匾额，氛围感直接拉满。",
    "era": "1990s",
    "palette": [
      "#090B12",
      "#121826",
      "#FB7185",
      "#34D399"
    ],
    "tags": [
      "港风",
      "霓虹",
      "城市夜景",
      "影视感"
    ],
    "useCases": [
      "城市漫游",
      "港片影评",
      "美食探店"
    ],
    "visualKind": "neon-hongkong",
    "typography": "粗宋体/楷体霓虹双线发光边框",
    "texture": "玻璃灯管外发光 + 轻微电流闪烁质感",
    "agentConfig": "90s 港风霓虹招牌：深夜蓝黑底(#090B12)，双层发光圆角灯箱框，玫瑰红(#FB7185)主字与霓虹翠绿(#34D399)副标交替微闪。",
    "videoPrompt": "1990s Hong Kong street neon signboard aesthetic, glowing rose pink and emerald green glass neon tubes on dark midnight rain backdrop, authentic flickering cinema mood",
    "remotionHint": "双层发光边框配合模拟霓虹灯管启动瞬间的快速闪烁关键帧。"
  },
  {
    "id": "style-030",
    "code": "No.030",
    "category": "style",
    "subCategory": "现代与数字",
    "nameZh": "北欧暖白极简",
    "nameEn": "Nordic Warm Minimal",
    "summary": "燕麦色、亚麻灰与陶土棕低饱和莫兰迪色系，柔和圆角与呼吸感留白，耐看且高级。",
    "era": "2020s",
    "palette": [
      "#F5F1EB",
      "#EAE3D8",
      "#2C2A29",
      "#A47551"
    ],
    "tags": [
      "北欧",
      "极简",
      "治愈",
      "家居好物"
    ],
    "useCases": [
      "家居设计",
      "咖啡生活",
      "极简主义"
    ],
    "visualKind": "nordic-warm",
    "typography": "人文无衬线体 + 宽松行距",
    "texture": "亚麻暖白肌理 + 柔和 20px 圆角区块",
    "agentConfig": "北欧暖白极简风：燕麦底(#F5F1EB)配浅亚麻卡(#EAE3D8)，深咖炭字(#2C2A29)与陶土棕(#A47551)点缀，无多余装饰线条。",
    "videoPrompt": "Scandinavian warm minimalist design, oatmeal and linen beige palette, terracotta brown accent, generous negative space, calm architectural lifestyle graphics",
    "remotionHint": "柔和圆角卡片缓慢平滑展开，无剧烈弹性，追求静谧呼吸感。"
  },
  {
    "id": "style-031",
    "code": "No.031",
    "category": "style",
    "subCategory": "平面与排版",
    "nameZh": "工业警示铭牌",
    "nameEn": "Industrial Spec Plate",
    "summary": "斜纹安全警示条、安全橙与水泥灰金属铭牌、铆钉角标，硬派机能与工业设计感。",
    "era": "2010s",
    "palette": [
      "#18191B",
      "#25272B",
      "#F5F5F5",
      "#FF5500"
    ],
    "tags": [
      "工业风",
      "机能",
      "硬件评测",
      "硬核"
    ],
    "useCases": [
      "数码硬件评测",
      "汽车测评",
      "户外装备"
    ],
    "visualKind": "industrial-label",
    "typography": "硬朗等宽工业编号 + 全大写参数表",
    "texture": "45度黑橙警示斜纹 + 四角螺钉/编号铭牌",
    "agentConfig": "机能工业铭牌风格：深水泥灰(#18191B)金属底板，国际安全橙(#FF5500)警示斜纹条与规格参数矩阵，硬朗直切角。",
    "videoPrompt": "industrial technical spec plate aesthetic, matte dark gunmetal grey, international safety orange hazard stripes, stencil serial codes, rugged hardware review graphics",
    "remotionHint": "顶部斜纹警示带缓慢流动，参数栏逐行硬切点亮。"
  },
  {
    "id": "style-032",
    "code": "No.032",
    "category": "style",
    "subCategory": "艺术与插画",
    "nameZh": "侘寂陶土肌理",
    "nameEn": "Wabi-Sabi Ceramic",
    "summary": "粗陶微瑕颗粒、大地灰褐与不对称自然留白，东方哲学式的克制与高级静谧。",
    "era": "2020s",
    "palette": [
      "#E8E2D9",
      "#DAD1C5",
      "#3A332C",
      "#8C6D53"
    ],
    "tags": [
      "侘寂",
      "东方",
      "静谧",
      "茶器美学"
    ],
    "useCases": [
      "美学哲学",
      "空间探访",
      "深度访谈"
    ],
    "visualKind": "ceramic-wabi",
    "typography": "细宋体 + 极简印刻序号",
    "texture": "粗陶砂砾微噪点 + 有机不规则圆弧",
    "agentConfig": "侘寂粗陶视觉：灰米陶土底(#E8E2D9)带细腻砂砾质感，深褐炭字(#3A332C)与柔和有机曲线色块，留白超过 45%。",
    "videoPrompt": "Japanese wabi-sabi ceramic texture aesthetic, raw clay taupe and stone grey tones, organic imperfect curves, refined thin serif typography, serene meditative motion",
    "remotionHint": "有机圆弧背景极慢呼吸缩放，文字柔和溶解显现。"
  },
  {
    "id": "style-033",
    "code": "No.033",
    "category": "style",
    "subCategory": "现代与数字",
    "nameZh": "全息镭射幻彩",
    "nameEn": "Holographic Iridescent",
    "summary": "珍珠母贝般流动的粉蓝青镭射光带、未来感通透卡片，年轻潮酷且吸睛。",
    "era": "2020s",
    "palette": [
      "#0B0D17",
      "#171B2E",
      "#F0F9FF",
      "#C084FC"
    ],
    "tags": [
      "镭射",
      "幻彩",
      "潮流",
      "AI未来"
    ],
    "useCases": [
      "AI 创意展示",
      "新品预告",
      "美妆潮玩"
    ],
    "visualKind": "holographic",
    "typography": "现代几何无衬线 + 幻彩渐变描边",
    "texture": "多色流动镭射斜光带 + 高光折射边框",
    "agentConfig": "全息镭射风格：深蓝黑底(#0B0D17)承载动态流动的青-紫-粉镭射渐变卡边，视觉通透闪耀，适合前沿概念与视觉秀。",
    "videoPrompt": "iridescent holographic foil card aesthetic, shifting cyan violet rose prism reflections on deep midnight navy, sleek futuristic sheen motion",
    "remotionHint": "用 135deg 多色线性渐变背景位置平滑往复移动，营造镭射反光。"
  },
  {
    "id": "style-034",
    "code": "No.034",
    "category": "style",
    "subCategory": "艺术与插画",
    "nameZh": "剪纸层叠立体",
    "nameEn": "Layered Paper Cutout",
    "summary": "多层彩色卡纸叠放出的真实落影与层次纵深，兼具童趣工艺感与信息分层效率。",
    "era": "2010s",
    "palette": [
      "#F9F5EB",
      "#E6CCB2",
      "#264653",
      "#E76F51"
    ],
    "tags": [
      "剪纸",
      "层次感",
      "手工",
      "科普动画"
    ],
    "useCases": [
      "经济科普",
      "故事绘本",
      "品牌故事"
    ],
    "visualKind": "origami-cut",
    "typography": "温润粗体无衬线 + 剪纸标签条",
    "texture": "多层卡纸阶梯投影 + 纸张细微纤维感",
    "agentConfig": "立体剪纸分层风：暖白底上叠放深海青(#264653)、琥珀(#E9C46A)与珊瑚橙(#E76F51)三层纸切块，每层带柔和立体落影。",
    "videoPrompt": "tactile layered paper cutout craft illustration, multi-depth colored cardstock shapes casting soft realistic shadows, warm coral teal and cream palette, charming explainer graphics",
    "remotionHint": "三层不同景深的纸片错开入场时间并带轻微视差位移。"
  },
  {
    "id": "style-035",
    "code": "No.035",
    "category": "style",
    "subCategory": "复古与电影",
    "nameZh": "磁带未来主义",
    "nameEn": "Cassette Futurism 70s",
    "summary": "70 年代太空船仪表盘、CRT 琥珀荧光屏与机械拨杆质感，《异形》《星球大战》式硬核科幻。",
    "era": "1970s",
    "palette": [
      "#12100E",
      "#1F1A16",
      "#F59E0B",
      "#D97706"
    ],
    "tags": [
      "复古科幻",
      "仪表盘",
      "琥珀屏",
      "硬核"
    ],
    "useCases": [
      "科幻影评",
      "太空探索",
      "科技史"
    ],
    "visualKind": "cassette-futurism",
    "typography": "CRT 琥珀色等宽仪表字 + 机械分段条",
    "texture": "琥珀荧光扫线 + 仪表盘刻度框",
    "agentConfig": "1970s 磁带未来主义：焦炭棕黑底(#12100E)，全屏单色琥珀金(#F59E0B)CRT 仪表线框与分段指示灯，模拟老式星舰终端。",
    "videoPrompt": "1970s cassette futurism spacecraft CRT monitor, monochrome glowing amber gold telemetry readouts and segmented gauges on charcoal screen, retro sci-fi UI",
    "remotionHint": "单色琥珀荧光边框 + 分段能量条跳动与微弱扫描线。"
  },
  {
    "id": "style-036",
    "code": "No.036",
    "category": "style",
    "subCategory": "编辑与纸质",
    "nameZh": "水墨留白题签",
    "nameEn": "Editorial Ink Wash",
    "summary": "宣纸留白、淡墨晕染山影与朱红竖章，克制雅致的当代新中式叙事包装。",
    "era": "2020s",
    "palette": [
      "#F4F2EC",
      "#E6E2D8",
      "#1C1C1C",
      "#A62C2B"
    ],
    "tags": [
      "新中式",
      "水墨",
      "雅致",
      "人文"
    ],
    "useCases": [
      "文化深度长视频",
      "诗歌朗诵",
      "国风纪录片"
    ],
    "visualKind": "editorial-ink",
    "typography": "新中式瘦长宋体 + 朱红细框题签",
    "texture": "宣纸肌理 + 极淡墨韵径向渐变",
    "agentConfig": "当代新中式水墨风：生宣米白底(#F4F2EC)一角淡淡墨晕，纯墨黑(#1C1C1C)细宋体配朱红(#A62C2B)细线竖签，强调计白当黑。",
    "videoPrompt": "contemporary minimalist Chinese ink wash editorial title card, soft grey ink diffusion on rice paper, slender serif typography with crimson red vertical seal, serene poetic motion",
    "remotionHint": "背景淡墨圆晕缓慢扩散，竖排题签文字优雅逐字淡入。"
  }
];
