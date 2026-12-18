import { useEffect, useMemo, useState } from 'react';
import { STYLES_DATA } from './data/stylesData';
import { MOTIONS_DATA } from './data/motionsData';
import { LIGHTING_DATA } from './data/lightingData';
import { generateAgentSpec } from './data/presetsAndSamples';
import { VfxBgMode, VfxPreset } from './data/vfxPresets';
import { AtlasCard, MixRecipe, VaultExportData } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VfxCardStudioSection } from './components/VfxCardStudioSection';
import { VfxExportStudioModal } from './components/VfxExportStudioModal';
import { AtlasSection } from './components/AtlasSection';
import { CardInspectorModal } from './components/CardInspectorModal';
import { MixStudioSection } from './components/MixStudioSection';
import { ScriptMatcherSection } from './components/ScriptMatcherSection';
import { MyVaultSection } from './components/MyVaultSection';
import { CommandSearchModal } from './components/CommandSearchModal';
import { Toast } from './components/Toast';
import { Logo } from './components/Logo';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('motiondesk-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [favorites, setFavorites] = useState<string[]>(() =>
    loadJson<string[]>('motiondesk-favorites', ['style-001', 'style-017', 'motion-042', 'lighting-076'])
  );
  const [savedMixes, setSavedMixes] = useState<MixRecipe[]>(() =>
    loadJson<MixRecipe[]>('motiondesk-mixes', [])
  );
  const [customCards, setCustomCards] = useState<AtlasCard[]>(() =>
    loadJson<AtlasCard[]>('motiondesk-custom-cards', [])
  );

  const [mixStyleId, setMixStyleId] = useState('style-017');
  const [mixMotionId, setMixMotionId] = useState('motion-042');
  const [mixLightingId, setMixLightingId] = useState('lighting-076');

  const [activeVfxPreset, setActiveVfxPreset] = useState<VfxPreset | null>(null);
  const [activeVfxBgMode, setActiveVfxBgMode] = useState<VfxBgMode>('original');

  const [inspectedCard, setInspectedCard] = useState<AtlasCard | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('motiondesk-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('motiondesk-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('motiondesk-mixes', JSON.stringify(savedMixes));
  }, [savedMixes]);

  useEffect(() => {
    localStorage.setItem('motiondesk-custom-cards', JSON.stringify(customCards));
  }, [customCards]);

  // Global Cmd+K / Ctrl+K / '/' search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allStyles = useMemo(
    () => [...STYLES_DATA, ...customCards.filter((c) => c.category === 'style')],
    [customCards]
  );
  const allMotions = useMemo(
    () => [...MOTIONS_DATA, ...customCards.filter((c) => c.category === 'motion')],
    [customCards]
  );
  const allLighting = useMemo(
    () => [...LIGHTING_DATA, ...customCards.filter((c) => c.category === 'lighting')],
    [customCards]
  );
  const allCards = useMemo(
    () => [...allStyles, ...allMotions, ...allLighting],
    [allStyles, allMotions, allLighting]
  );

  const openVfxStudio = (preset: VfxPreset, initialBg: VfxBgMode = 'original') => {
    setActiveVfxPreset(preset);
    setActiveVfxBgMode(initialBg);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      notify(exists ? '已从视觉指纹库移除收藏' : '已收藏到我的视觉指纹库 ★');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleSendToMix = (card: AtlasCard) => {
    if (card.category === 'style') setMixStyleId(card.id);
    if (card.category === 'motion') setMixMotionId(card.id);
    if (card.category === 'lighting') setMixLightingId(card.id);
    notify(`已将「${card.nameZh}」载入实时混搭合成台`);
    document.getElementById('mix-studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToMix = (styleId: string, motionId: string, lightingId: string) => {
    setMixStyleId(styleId);
    setMixMotionId(motionId);
    setMixLightingId(lightingId);
    notify('已载入三层组合到混搭合成台');
    document.getElementById('mix-studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickCopy = async (card: AtlasCard) => {
    const spec = generateAgentSpec(card, {
      headline: card.nameZh,
      subline: `${card.code} · ${card.nameEn}`,
      bgColor: card.palette[0],
      primaryColor: card.palette[2],
      accentColor: card.palette[3],
      duration: card.defaultDuration || 0.75,
      easingId: card.defaultEasingId || 'elastic-overshoot',
      aspect: '16:9',
    });
    try {
      await navigator.clipboard.writeText(spec);
      notify(`已复制「${card.nameZh}」AI Agent 包装配方`);
    } catch {
      notify('复制失败，请检查剪贴板权限');
    }
  };

  const handleSaveMix = (recipe: MixRecipe) => {
    setSavedMixes((prev) => [recipe, ...prev]);
    notify(`已保存混搭配方「${recipe.name}」到我的指纹库`);
  };

  const handleCreateCustomCard = (card: AtlasCard) => {
    setCustomCards((prev) => [card, ...prev]);
    notify(`已创建专属卡片「${card.code} ${card.nameZh}」并加入图鉴`);
  };

  const handleDeleteCustomCard = (id: string) => {
    setCustomCards((prev) => prev.filter((c) => c.id !== id));
    setFavorites((prev) => prev.filter((f) => f !== id));
    notify('已删除自定义卡片');
  };

  const handleImportVault = (data: VaultExportData) => {
    setFavorites(data.favorites);
    setSavedMixes(data.savedMixes);
    setCustomCards(data.customCards);
    notify(
      `已恢复视觉指纹库：${data.favorites.length} 条收藏 / ${data.savedMixes.length} 套混搭 / ${data.customCards.length} 张自定义卡`
    );
  };

  return (
    <div className="min-h-screen studio-grid-bg flex flex-col">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        vaultCount={favorites.length + savedMixes.length + customCards.length}
      />

      <main className="flex-1">
        <HeroSection
          totalAtlasCount={allCards.length}
          onOpenVfxStudio={(preset) => openVfxStudio(preset, 'original')}
        />

        {/* Flagship Section #1: 24 Canvas 60fps Cards & High-Impact VFX + Real WebM/PNG Export */}
        <VfxCardStudioSection onOpenStudio={openVfxStudio} />

        {/* Secondary Modules: 90-card Atlas, Mix Studio, Script Matcher, My Vault */}
        <AtlasSection
          allCards={allCards}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onInspectCard={setInspectedCard}
          onSendToMix={handleSendToMix}
          onQuickCopy={handleQuickCopy}
        />

        <MixStudioSection
          styles={allStyles}
          motions={allMotions}
          lighting={allLighting}
          selectedStyleId={mixStyleId}
          selectedMotionId={mixMotionId}
          selectedLightingId={mixLightingId}
          onChangeStyle={setMixStyleId}
          onChangeMotion={setMixMotionId}
          onChangeLighting={setMixLightingId}
          onSaveMix={handleSaveMix}
          onNotify={notify}
        />

        <ScriptMatcherSection
          allCards={allCards}
          styles={allStyles}
          motions={allMotions}
          lighting={allLighting}
          onPreviewCombo={handleJumpToMix}
          onNotify={notify}
        />

        <MyVaultSection
          allCards={allCards}
          favorites={favorites}
          savedMixes={savedMixes}
          customCards={customCards}
          onToggleFavorite={toggleFavorite}
          onDeleteMix={(id) => {
            setSavedMixes((prev) => prev.filter((m) => m.id !== id));
            notify('已删除该混搭配方');
          }}
          onLoadMix={(mix) => handleJumpToMix(mix.styleId, mix.motionId, mix.lightingId)}
          onCreateCustomCard={handleCreateCustomCard}
          onDeleteCustomCard={handleDeleteCustomCard}
          onInspectCard={setInspectedCard}
          onImportVault={handleImportVault}
          onNotify={notify}
        />
      </main>

      <footer
        className="border-t py-10 mt-10"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size={30} />
          <div className="text-xs text-center sm:text-right space-y-1" style={{ color: 'var(--text-muted)' }}>
            <div>
              MotionDesk 2.0 · 动效工作台 — 42 套 60FPS 包装卡片与特效视频导出 + 90 张三库视觉图鉴
            </div>
            <div className="font-mono-code text-[11px]">
              HTML5 Canvas 2D Engine · MediaRecorder WebM / Transparent PNG Export · React · TypeScript
            </div>
          </div>
        </div>
      </footer>

      <VfxExportStudioModal
        preset={activeVfxPreset}
        initialBgMode={activeVfxBgMode}
        onClose={() => setActiveVfxPreset(null)}
        onNotify={notify}
      />

      <CardInspectorModal
        card={inspectedCard}
        isFavorite={inspectedCard ? favorites.includes(inspectedCard.id) : false}
        onClose={() => setInspectedCard(null)}
        onToggleFavorite={toggleFavorite}
        onSendToMix={handleSendToMix}
        onCopySuccess={notify}
      />

      <CommandSearchModal
        open={searchOpen}
        allCards={allCards}
        onClose={() => setSearchOpen(false)}
        onSelectCard={setInspectedCard}
        onSelectVfx={(preset) => openVfxStudio(preset, 'original')}
      />

      <Toast message={toastMsg} />
    </div>
  );
}

export default App;
