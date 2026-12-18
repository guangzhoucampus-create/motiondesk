export type CardCategory = 'style' | 'motion' | 'lighting';

export type StyleVisualKind =
  | 'paper-tag'
  | 'riso-zine'
  | 'newspaper'
  | 'swiss-grid'
  | 'dossier'
  | 'y2k-chrome'
  | 'vhs-tape'
  | 'kodak-film'
  | 'cyber-terminal'
  | 'bauhaus'
  | 'liquid-glass'
  | 'apple-minimal'
  | 'clay-3d'
  | 'ukiyoe'
  | 'manga-halftone'
  | 'blueprint'
  | 'dark-studio'
  | 'micro-science'
  | 'pixel-arcade'
  | 'chalkboard'
  | 'brutalist'
  | 'art-deco'
  | 'vaporwave'
  | 'botanical'
  | 'kinetic-poster'
  | 'receipt-thermal'
  | 'polaroid-scrap'
  | 'magazine-vogue'
  | 'neon-hongkong'
  | 'nordic-warm'
  | 'industrial-label'
  | 'ceramic-wabi'
  | 'holographic'
  | 'origami-cut'
  | 'cassette-futurism'
  | 'editorial-ink';

export type MotionAnimKind =
  | 'pop-in'
  | 'overshoot'
  | 'kinetic-type'
  | 'count-up'
  | 'typewriter'
  | 'mask-reveal'
  | 'split-screen'
  | 'glitch-cut'
  | 'dolly-zoom'
  | 'rack-focus'
  | 'parallax'
  | 'whip-pan'
  | 'ink-bleed'
  | 'card-fan'
  | 'red-stamp'
  | 'highlight-sweep'
  | 'lower-third'
  | 'callout-line'
  | 'progress-ticker'
  | 'waveform'
  | 'flip-3d'
  | 'zoom-punch'
  | 'black-flash'
  | 'floating-tag'
  | 'elastic-slide'
  | 'stagger-list'
  | 'orbit-ring'
  | 'curtain-wipe'
  | 'shutter-snap'
  | 'morph-badge'
  | 'ticker-marquee'
  | 'split-flap'
  | 'magnetic-pull'
  | 'shake-impact'
  | 'zoom-out-reveal'
  | 'spotlight-pan';

export type LightingFxKind =
  | 'rim-light'
  | 'volumetric-beam'
  | 'window-shadow'
  | 'anamorphic-flare'
  | 'neon-cyber-glow'
  | 'film-grain-halation'
  | 'softbox-studio'
  | 'vignette-focus'
  | 'golden-hour'
  | 'chromatic-aberration'
  | 'crt-scanlines'
  | 'dust-motes'
  | 'prism-refraction'
  | 'noir-chiaroscuro'
  | 'cyber-grid-scan'
  | 'warm-paper-grain'
  | 'cold-scifi-mist'
  | 'spotlight-track';

export interface AtlasCard {
  id: string;
  code: string; // e.g. No.001
  category: CardCategory;
  subCategory: string;
  nameZh: string;
  nameEn: string;
  summary: string;
  era?: string; // e.g. "1920s", "1950s", "2020s"
  palette: [string, string, string, string]; // [bg, surface, primary, accent]
  tags: string[];
  useCases: string[];
  visualKind?: StyleVisualKind;
  animKind?: MotionAnimKind;
  fxKind?: LightingFxKind;
  defaultDuration?: number; // seconds
  defaultEasingId?: string;
  typography?: string;
  texture?: string;
  agentConfig: string;
  videoPrompt: string;
  remotionHint: string;
  isCustom?: boolean;
}

export interface EasingPreset {
  id: string;
  nameZh: string;
  nameEn: string;
  bezier: [number, number, number, number];
  css: string;
  description: string;
}

export interface InspectorParams {
  headline: string;
  subline: string;
  bgColor: string;
  primaryColor: string;
  accentColor: string;
  duration: number;
  easingId: string;
  aspect: '16:9' | '9:16';
}

export interface MixRecipe {
  id: string;
  name: string;
  styleId: string;
  motionId: string;
  lightingId: string;
  headline: string;
  subline: string;
  createdAt: string;
  note?: string;
}

export type BeatType =
  | '开头钩子'
  | '核心观点'
  | '数据对比'
  | '金句强调'
  | '章节转场'
  | '结尾行动号召';

export interface ScriptBeat {
  id: string;
  index: number;
  timecode: string;
  text: string;
  beatType: BeatType;
  reason: string;
  styleId: string;
  motionId: string;
  lightingId: string;
}

export interface VaultExportData {
  version: string;
  exportedAt: string;
  favorites: string[];
  savedMixes: MixRecipe[];
  customCards: AtlasCard[];
}
