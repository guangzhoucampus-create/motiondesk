import { VfxRenderConfig } from '../data/vfxPresets';

export const FONT_SANS = '"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
export const FONT_MONO = '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace';

export function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

export function easeOutCubic(t: number): number {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutExpo(t: number): number {
  const x = clamp(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function easeOutBack(t: number): number {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(230, 184, 106, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2
): number {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';

  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length === maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && chars.join('').length > lines.join('').length) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
  }

  lines.forEach((line, idx) => {
    ctx.fillText(line, x, y + idx * lineHeight);
  });
  return lines.length * lineHeight;
}

export function drawStudioBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  cfg: VfxRenderConfig
) {
  ctx.clearRect(0, 0, w, h);

  if (cfg.bgMode === 'transparent') {
    return;
  }

  if (cfg.bgMode === 'greenscreen') {
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  // Original studio dark/themed background
  ctx.fillStyle = cfg.bgColor;
  ctx.fillRect(0, 0, w, h);

  const light = isLightColor(cfg.bgColor);

  // Ambient moving radial glows
  const gx1 = w * (0.22 + Math.sin(t * 0.6) * 0.08);
  const gy1 = h * (0.25 + Math.cos(t * 0.5) * 0.08);
  const g1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, Math.max(w, h) * 0.55);
  g1.addColorStop(0, hexToRgba(cfg.primaryColor, light ? 0.16 : 0.22));
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const gx2 = w * (0.78 + Math.cos(t * 0.55) * 0.08);
  const gy2 = h * (0.75 + Math.sin(t * 0.45) * 0.08);
  const g2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(w, h) * 0.52);
  g2.addColorStop(0, hexToRgba(cfg.accentColor, light ? 0.14 : 0.2));
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural studio micro-grid
  const step = Math.max(24, Math.round(Math.min(w, h) / 14));
  ctx.strokeStyle = light ? 'rgba(15,23,42,0.055)' : 'rgba(255,255,255,0.038)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

export function drawBadgePill(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  s: number,
  color: string,
  align: 'left' | 'center' = 'left'
) {
  ctx.save();
  ctx.font = `700 ${Math.round(16 * s)}px ${FONT_MONO}`;
  const padX = 14 * s;
  const h = 30 * s;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bx = align === 'center' ? x - bw / 2 : x;

  roundRectPath(ctx, bx, y, bw, h, h / 2);
  ctx.fillStyle = hexToRgba(color, 0.18);
  ctx.fill();
  ctx.strokeStyle = hexToRgba(color, 0.65);
  ctx.lineWidth = Math.max(1, 1.5 * s);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, y + h / 2 + 1 * s);
  ctx.restore();
}
