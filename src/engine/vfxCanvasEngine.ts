import { VfxRenderConfig } from '../data/vfxPresets';
import { drawStudioBackdrop } from './vfxHelpers';
import { renderPackagingCard } from './vfxCardsRenderer';
import { renderHighImpactVfx } from './vfxEffectsRenderer';

/**
 * Deterministic 60fps HTML5 Canvas 2D renderer for all 24 MotionDesk 2.0 presets.
 * Used identically for live cards, modal stage preview, HD PNG snapshots, and MediaRecorder WebM recording.
 */
export function renderVfxFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsedSec: number,
  cfg: VfxRenderConfig
) {
  const t = Math.max(0, elapsedSec * (cfg.speed || 1));
  drawStudioBackdrop(ctx, width, height, t, cfg);

  if (renderPackagingCard(ctx, width, height, t, cfg)) return;
  renderHighImpactVfx(ctx, width, height, t, cfg);
}
