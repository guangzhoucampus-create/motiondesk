import { VfxRenderConfig } from '../data/vfxPresets';
import {
  clamp,
  drawBadgePill,
  drawWrappedText,
  easeOutBack,
  easeOutCubic,
  easeOutExpo,
  FONT_MONO,
  FONT_SANS,
  hexToRgba,
  roundRectPath,
} from './vfxHelpers';

export function renderPackagingCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  cfg: VfxRenderConfig
): boolean {
  const s = Math.min(w, h) / 720;
  const loopT = t % 4.5;
  const enter = easeOutBack(clamp(loopT / 0.7));
  const enterSmooth = easeOutExpo(clamp(loopT / 0.85));

  switch (cfg.presetId) {
    case 'glass-3d-insight': {
      const cw = Math.min(w * 0.82, 860 * s);
      const ch = Math.min(h * 0.62, 410 * s);
      const cx = w / 2;
      const cy = h / 2;
      const tilt = Math.sin(t * 1.4) * 0.035;
      const floatY = Math.sin(t * 1.9) * 10 * s;

      ctx.save();
      ctx.translate(cx, cy + floatY);
      ctx.scale(0.86 + 0.14 * enter, 0.86 + 0.14 * enter);
      ctx.rotate(tilt);

      // Soft ambient drop shadow
      ctx.shadowColor = hexToRgba(cfg.accentColor, 0.35);
      ctx.shadowBlur = 46 * s;
      ctx.shadowOffsetY = 20 * s;

      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 28 * s);
      const cardGrad = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
      cardGrad.addColorStop(0, 'rgba(22, 28, 42, 0.92)');
      cardGrad.addColorStop(1, 'rgba(12, 16, 26, 0.86)');
      ctx.fillStyle = cardGrad;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Diagonal rotating specular sheen clipped inside card
      ctx.save();
      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 28 * s);
      ctx.clip();
      const sheenX = -cw + ((t * 280 * s) % (cw * 2.4));
      const sheenGrad = ctx.createLinearGradient(sheenX, -ch / 2, sheenX + 180 * s, ch / 2);
      sheenGrad.addColorStop(0, 'rgba(255,255,255,0)');
      sheenGrad.addColorStop(0.5, 'rgba(255,255,255,0.14)');
      sheenGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);

      // Inner accent orb
      const orb = ctx.createRadialGradient(cw * 0.32, -ch * 0.25, 0, cw * 0.32, -ch * 0.25, 220 * s);
      orb.addColorStop(0, hexToRgba(cfg.primaryColor, 0.28));
      orb.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orb;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
      ctx.restore();

      // Animated neon border
      const borderAngle = t * 1.2;
      const bx1 = Math.cos(borderAngle) * cw * 0.5;
      const by1 = Math.sin(borderAngle) * ch * 0.5;
      const borderGrad = ctx.createLinearGradient(-bx1, -by1, bx1, by1);
      borderGrad.addColorStop(0, cfg.primaryColor);
      borderGrad.addColorStop(0.5, 'rgba(255,255,255,0.22)');
      borderGrad.addColorStop(1, cfg.accentColor);
      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 28 * s);
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      // Badge & Metric pill
      const pad = 44 * s;
      drawBadgePill(ctx, cfg.badge, -cw / 2 + pad, -ch / 2 + pad, s, cfg.primaryColor);

      ctx.font = `800 ${Math.round(32 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.metric, cw / 2 - pad, -ch / 2 + pad - 2 * s);

      // Headline
      ctx.font = `800 ${Math.round(44 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#F8FAFC';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      const usedH = drawWrappedText(
        ctx,
        cfg.headline,
        -cw / 2 + pad,
        -ch / 2 + pad + 56 * s,
        cw - pad * 2,
        56 * s,
        2
      );

      // Subline
      ctx.font = `500 ${Math.round(22 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203, 213, 225, 0.88)';
      drawWrappedText(
        ctx,
        cfg.subline,
        -cw / 2 + pad,
        -ch / 2 + pad + 72 * s + usedH,
        cw - pad * 2,
        32 * s,
        2
      );

      // Bottom glowing progress bar
      const barY = ch / 2 - 30 * s;
      const barW = cw - pad * 2;
      roundRectPath(ctx, -cw / 2 + pad, barY, barW, 6 * s, 3 * s);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fill();
      roundRectPath(ctx, -cw / 2 + pad, barY, barW * (0.35 + 0.65 * enterSmooth), 6 * s, 3 * s);
      const pg = ctx.createLinearGradient(-cw / 2 + pad, 0, cw / 2 - pad, 0);
      pg.addColorStop(0, cfg.primaryColor);
      pg.addColorStop(1, cfg.accentColor);
      ctx.fillStyle = pg;
      ctx.fill();

      ctx.restore();
      return true;
    }

    case 'kpi-dashboard': {
      const cw = Math.min(w * 0.84, 920 * s);
      const ch = Math.min(h * 0.68, 460 * s);
      const x0 = (w - cw) / 2;
      const y0 = (h - ch) / 2;
      const p = easeOutExpo(clamp(loopT / 1.4));

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(13, 18, 28, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 38 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + pad, s, cfg.primaryColor);

      // Animated hero metric count-up
      const numericMatch = cfg.metric.match(/([+-]?)(\d+(?:\.\d+)?)(.*)/);
      let displayMetric = cfg.metric;
      if (numericMatch) {
        const sign = numericMatch[1];
        const targetVal = parseFloat(numericMatch[2]);
        const suffix = numericMatch[3];
        const val = targetVal * p;
        displayMetric = `${sign}${Number.isInteger(targetVal) ? Math.round(val) : val.toFixed(1)}${suffix}`;
      }

      ctx.font = `900 ${Math.round(74 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.55);
      ctx.shadowBlur = 24 * s;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(displayMetric, x0 + pad, y0 + pad + 44 * s);
      ctx.shadowBlur = 0;

      ctx.font = `700 ${Math.round(28 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(cfg.headline, x0 + pad, y0 + pad + 128 * s);

      ctx.font = `500 ${Math.round(18 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.95)';
      ctx.fillText(cfg.subline, x0 + pad, y0 + pad + 166 * s);

      // Rising glowing bar chart
      const chartX = x0 + pad;
      const chartY = y0 + ch - pad - 150 * s;
      const chartW = cw - pad * 2;
      const chartH = 142 * s;
      const values = [0.24, 0.38, 0.33, 0.54, 0.62, 0.78, 0.95];
      const gap = 16 * s;
      const barW = (chartW - gap * (values.length - 1)) / values.length;

      // Baseline
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1.5 * s;
      ctx.beginPath();
      ctx.moveTo(chartX, chartY + chartH);
      ctx.lineTo(chartX + chartW, chartY + chartH);
      ctx.stroke();

      const pts: { x: number; y: number }[] = [];
      values.forEach((v, idx) => {
        const barP = easeOutExpo(clamp((loopT - idx * 0.08) / 0.9));
        const bh = chartH * v * barP;
        const bx = chartX + idx * (barW + gap);
        const by = chartY + chartH - bh;
        pts.push({ x: bx + barW / 2, y: by - 12 * s });

        const bg = ctx.createLinearGradient(0, by, 0, chartY + chartH);
        bg.addColorStop(0, idx === values.length - 1 ? cfg.primaryColor : cfg.accentColor);
        bg.addColorStop(1, hexToRgba(idx === values.length - 1 ? cfg.primaryColor : cfg.accentColor, 0.12));
        roundRectPath(ctx, bx, by, barW, Math.max(4 * s, bh), 8 * s);
        ctx.fillStyle = bg;
        ctx.fill();
      });

      // Glowing sparkline overlay
      if (pts.length > 1) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3 * s;
        ctx.shadowColor = cfg.primaryColor;
        ctx.shadowBlur = 14 * s;
        ctx.stroke();
        ctx.shadowBlur = 0;

        const last = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(last.x, last.y, (6 + Math.sin(t * 7) * 2) * s, 0, Math.PI * 2);
        ctx.fillStyle = cfg.primaryColor;
        ctx.fill();
      }

      ctx.restore();
      return true;
    }

    case 'vs-duel-card': {
      const partsH = cfg.headline.split(/vs|VS|对比/i).map((x) => x.trim()).filter(Boolean);
      const partsS = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const leftTitle = partsH[0] || '传统模板';
      const rightTitle = partsH[1] || '三库混搭';
      const leftSub = partsS[0] || '千篇一律 · 效率低';
      const rightSub = partsS[1] || '专属指纹 · 60FPS 导出';

      const cardW = Math.min(w * 0.39, 440 * s);
      const cardH = Math.min(h * 0.56, 360 * s);
      const cy = h / 2;
      const slide = easeOutBack(clamp(loopT / 0.65));
      const offset = (1 - slide) * 220 * s;

      ctx.save();
      // Left Card
      const lx = w / 2 - cardW - 26 * s - offset;
      roundRectPath(ctx, lx, cy - cardH / 2, cardW, cardH, 22 * s);
      ctx.fillStyle = 'rgba(20, 18, 28, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.75);
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      drawBadgePill(ctx, 'OPTION A · 对比项', lx + 28 * s, cy - cardH / 2 + 30 * s, s, cfg.primaryColor);
      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#F8FAFC';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, leftTitle, lx + 28 * s, cy - 36 * s, cardW - 56 * s, 44 * s, 2);
      ctx.font = `500 ${Math.round(20 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203,213,225,0.85)';
      drawWrappedText(ctx, leftSub, lx + 28 * s, cy + 62 * s, cardW - 56 * s, 28 * s, 2);

      // Right Card
      const rx = w / 2 + 26 * s + offset;
      roundRectPath(ctx, rx, cy - cardH / 2, cardW, cardH, 22 * s);
      ctx.fillStyle = 'rgba(14, 22, 34, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.accentColor, 0.85);
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      drawBadgePill(ctx, 'OPTION B · 推荐方案', rx + 28 * s, cy - cardH / 2 + 30 * s, s, cfg.accentColor);
      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#F8FAFC';
      drawWrappedText(ctx, rightTitle, rx + 28 * s, cy - 36 * s, cardW - 56 * s, 44 * s, 2);
      ctx.font = `500 ${Math.round(20 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203,213,225,0.85)';
      drawWrappedText(ctx, rightSub, rx + 28 * s, cy + 62 * s, cardW - 56 * s, 28 * s, 2);

      // Center VS Emblem + sparks
      const vsScale = easeOutBack(clamp((loopT - 0.25) / 0.45));
      ctx.translate(w / 2, cy);
      ctx.scale(vsScale, vsScale);

      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + t * 1.4;
        const dist = (64 + ((t * 90 + i * 17) % 46)) * s;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, 3.2 * s, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? cfg.primaryColor : cfg.accentColor;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 52 * s, 0, Math.PI * 2);
      const vg = ctx.createLinearGradient(-52 * s, -52 * s, 52 * s, 52 * s);
      vg.addColorStop(0, cfg.primaryColor);
      vg.addColorStop(1, cfg.accentColor);
      ctx.fillStyle = vg;
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 32 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.font = `900 ${Math.round(34 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#0A0C10';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.metric || 'VS', 0, 2 * s);

      ctx.restore();
      return true;
    }

    case 'social-popup': {
      const cw = Math.min(w * 0.8, 780 * s);
      const ch = Math.min(h * 0.5, 320 * s);
      const cx = w / 2;
      const cy = h / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(0.8 + 0.2 * enter, 0.8 + 0.2 * enter);

      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(17, 22, 33, 0.96)';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 36 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.55);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 34 * s;
      // Avatar ring
      const avX = -cw / 2 + pad + 28 * s;
      const avY = -ch / 2 + pad + 28 * s;
      ctx.beginPath();
      ctx.arc(avX, avY, 28 * s, 0, Math.PI * 2);
      const ag = ctx.createLinearGradient(avX - 28 * s, avY - 28 * s, avX + 28 * s, avY + 28 * s);
      ag.addColorStop(0, cfg.primaryColor);
      ag.addColorStop(1, cfg.accentColor);
      ctx.fillStyle = ag;
      ctx.fill();

      ctx.font = `800 ${Math.round(24 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#0A0C10';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', avX, avY + 1 * s);

      // Author & Verified badge
      ctx.textAlign = 'left';
      ctx.font = `700 ${Math.round(22 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(cfg.subline, avX + 42 * s, avY - 8 * s);

      ctx.font = `600 ${Math.round(14 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(`✓ VERIFIED · ${cfg.badge}`, avX + 42 * s, avY + 18 * s);

      // Comment text
      ctx.font = `700 ${Math.round(32 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, cfg.headline, -cw / 2 + pad, -ch / 2 + pad + 82 * s, cw - pad * 2, 44 * s, 2);

      // Bottom interaction bar with live ticking likes
      const barY = ch / 2 - 44 * s;
      ctx.font = `700 ${Math.round(20 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(`♥ ${cfg.metric}`, -cw / 2 + pad, barY);

      ctx.fillStyle = 'rgba(148,163,184,0.85)';
      ctx.fillText('↻ 12.4K   💬 2.8K', -cw / 2 + pad + 150 * s, barY);

      // Floating hearts
      for (let i = 0; i < 6; i++) {
        const ht = (t * 0.8 + i * 0.35) % 1;
        const hx = cw / 2 - 60 * s + Math.sin(ht * 6 + i) * 22 * s;
        const hy = ch / 2 - 30 * s - ht * 150 * s;
        ctx.globalAlpha = (1 - ht) * 0.9;
        ctx.font = `${Math.round((16 + (i % 3) * 5) * s)}px ${FONT_SANS}`;
        ctx.fillStyle = cfg.accentColor;
        ctx.fillText('♥', hx, hy);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      return true;
    }

    case 'breaking-news': {
      const barH = 175 * s;
      const y0 = h - barH - 48 * s;
      const x0 = 48 * s;
      const bw = w - 96 * s;
      const slide = easeOutExpo(clamp(loopT / 0.7));

      ctx.save();
      ctx.translate(-(1 - slide) * w * 0.35, 0);

      // Main news plate
      roundRectPath(ctx, x0, y0, bw, barH, 16 * s);
      ctx.fillStyle = 'rgba(12, 16, 26, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.accentColor, 0.65);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Top red LIVE banner
      roundRectPath(ctx, x0, y0, 230 * s, 44 * s, 12 * s);
      ctx.fillStyle = cfg.primaryColor;
      ctx.fill();

      const pulse = 0.45 + 0.55 * Math.abs(Math.sin(t * 5));
      ctx.beginPath();
      ctx.arc(x0 + 26 * s, y0 + 22 * s, 7 * s, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${pulse})`;
      ctx.fill();

      ctx.font = `800 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.badge, x0 + 44 * s, y0 + 23 * s);

      // Headline
      ctx.font = `800 ${Math.round(36 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cfg.headline, x0 + 28 * s, y0 + 88 * s, bw - 56 * s);

      // Scrolling bottom ticker
      ctx.save();
      roundRectPath(ctx, x0, y0 + barH - 42 * s, bw, 42 * s, 0);
      ctx.clip();
      ctx.fillStyle = hexToRgba(cfg.accentColor, 0.16);
      ctx.fillRect(x0, y0 + barH - 42 * s, bw, 42 * s);

      ctx.font = `600 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      const ticker = `${cfg.subline}  ◆  ${cfg.subline}  ◆  ${cfg.subline}`;
      const scrollX = -((t * 140 * s) % (bw * 0.9));
      ctx.fillText(ticker, x0 + scrollX, y0 + barH - 20 * s);
      ctx.restore();

      ctx.restore();
      return true;
    }

    case 'cinematic-lower-third': {
      const x0 = 72 * s;
      const y0 = h - 220 * s;
      const barP = easeOutExpo(clamp(loopT / 0.45));
      const textP = easeOutExpo(clamp((loopT - 0.25) / 0.65));

      ctx.save();
      // Subtle frosted plate
      const plateW = Math.min(w - 144 * s, 720 * s) * textP;
      roundRectPath(ctx, x0 + 14 * s, y0, plateW, 136 * s, 14 * s);
      ctx.fillStyle = 'rgba(10, 14, 22, 0.86)';
      ctx.fill();

      // Vertical gold/cyan accent pillar
      const barH = 136 * s * barP;
      const bg = ctx.createLinearGradient(0, y0, 0, y0 + 136 * s);
      bg.addColorStop(0, cfg.primaryColor);
      bg.addColorStop(1, cfg.accentColor);
      roundRectPath(ctx, x0, y0 + (136 * s - barH) / 2, 8 * s, barH, 4 * s);
      ctx.fillStyle = bg;
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 18 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Masked text reveal
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0 + 18 * s, y0, w - x0, 140 * s);
      ctx.clip();

      const slideX = (1 - textP) * -120 * s;
      ctx.globalAlpha = textP;

      ctx.font = `700 ${Math.round(15 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.badge, x0 + 34 * s + slideX, y0 + 18 * s);

      ctx.font = `800 ${Math.round(40 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cfg.headline, x0 + 34 * s + slideX, y0 + 44 * s);

      ctx.font = `500 ${Math.round(19 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203,213,225,0.88)';
      ctx.fillText(cfg.subline, x0 + 34 * s + slideX, y0 + 96 * s);

      // Lens flare glint sweeping across divider
      const glintX = x0 + ((t * 260 * s) % (680 * s));
      const glint = ctx.createRadialGradient(glintX, y0, 0, glintX, y0, 75 * s);
      glint.addColorStop(0, hexToRgba(cfg.accentColor, 0.75));
      glint.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glint;
      ctx.fillRect(x0, y0 - 20 * s, 720 * s, 40 * s);

      ctx.restore();
      ctx.restore();
      return true;
    }

    case 'dossier-stamp': {
      const cw = Math.min(w * 0.8, 820 * s);
      const ch = Math.min(h * 0.6, 400 * s);
      const stampStart = 0.85;
      const stampP = clamp((loopT - stampStart) / 0.22);
      const impact = loopT > stampStart + 0.2 && loopT < stampStart + 0.45
        ? Math.sin(loopT * 90) * 8 * s * (1 - (loopT - stampStart - 0.2) / 0.25)
        : 0;

      ctx.save();
      ctx.translate(w / 2 + impact, h / 2 + impact * 0.5);

      // Manila folder tab
      roundRectPath(ctx, -cw / 2, -ch / 2 - 28 * s, 190 * s, 36 * s, 10 * s);
      ctx.fillStyle = '#C9B694';
      ctx.fill();

      // Main paper card
      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 16 * s);
      ctx.fillStyle = '#E6D9BF';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 30 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Ruled lines
      ctx.strokeStyle = 'rgba(30, 26, 22, 0.14)';
      ctx.lineWidth = 1.5 * s;
      for (let ly = -ch / 2 + 86 * s; ly < ch / 2 - 30 * s; ly += 48 * s) {
        ctx.beginPath();
        ctx.moveTo(-cw / 2 + 36 * s, ly);
        ctx.lineTo(cw / 2 - 36 * s, ly);
        ctx.stroke();
      }

      ctx.font = `700 ${Math.round(16 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#574C3F';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.badge, -cw / 2 + 38 * s, -ch / 2 + 32 * s);

      ctx.font = `900 ${Math.round(42 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#1C1917';
      drawWrappedText(ctx, cfg.headline, -cw / 2 + 38 * s, -ch / 2 + 96 * s, cw - 76 * s, 54 * s, 2);

      ctx.font = `600 ${Math.round(19 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#44403C';
      ctx.fillText(cfg.subline, -cw / 2 + 38 * s, ch / 2 - 64 * s);

      // Red Stamp Slam!
      if (loopT >= stampStart) {
        const sc = 2.4 - 1.4 * easeOutCubic(stampP);
        ctx.save();
        ctx.translate(cw * 0.24, ch * 0.16);
        ctx.rotate(-0.22);
        ctx.scale(sc, sc);
        ctx.globalAlpha = clamp(stampP * 1.5);

        const sw = 210 * s;
        const sh = 78 * s;
        roundRectPath(ctx, -sw / 2, -sh / 2, sw, sh, 10 * s);
        ctx.strokeStyle = cfg.primaryColor;
        ctx.lineWidth = 6 * s;
        ctx.stroke();
        roundRectPath(ctx, -sw / 2 + 7 * s, -sh / 2 + 7 * s, sw - 14 * s, sh - 14 * s, 6 * s);
        ctx.lineWidth = 2 * s;
        ctx.stroke();

        ctx.font = `900 ${Math.round(32 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = cfg.primaryColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.metric, 0, 2 * s);
        ctx.restore();
      }

      ctx.restore();
      return true;
    }

    case 'quote-highlighter': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = (w - cw) / 2;
      const y0 = (h - ch) / 2;
      const sweep = easeOutExpo(clamp((loopT - 0.35) / 0.85));

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 24 * s);
      ctx.fillStyle = 'rgba(18, 22, 34, 0.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Big editorial quote mark
      ctx.font = `900 ${Math.round(130 * s)}px Georgia, serif`;
      ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.25);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', x0 + 28 * s, y0 + 8 * s);

      drawBadgePill(ctx, cfg.badge, x0 + 104 * s, y0 + 38 * s, s, cfg.accentColor);

      // Animated marker highlight stroke behind headline
      const hlX = x0 + 48 * s;
      const hlY = y0 + 118 * s;
      const hlW = (cw - 96 * s) * sweep;
      ctx.save();
      ctx.translate(hlX, hlY);
      ctx.rotate(-0.015);
      roundRectPath(ctx, 0, 0, hlW, 56 * s, 10 * s);
      ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.36);
      ctx.fill();
      ctx.restore();

      ctx.font = `800 ${Math.round(40 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      drawWrappedText(ctx, cfg.headline, x0 + 54 * s, y0 + 122 * s, cw - 108 * s, 54 * s, 2);

      ctx.font = `500 ${Math.round(20 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(148,163,184,0.9)';
      ctx.fillText(cfg.subline, x0 + 54 * s, y0 + ch - 56 * s);

      ctx.restore();
      return true;
    }

    case 'terminal-code': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.62, 410 * s);
      const x0 = (w - cw) / 2;
      const y0 = (h - ch) / 2;

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 20 * s);
      ctx.fillStyle = 'rgba(9, 14, 22, 0.96)';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.25);
      ctx.shadowBlur = 32 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // macOS window bar
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(x0 + 2, y0 + 2, cw - 4, 46 * s);
      ['#EF4444', '#FACC15', '#10B981'].forEach((c, idx) => {
        ctx.beginPath();
        ctx.arc(x0 + 28 * s + idx * 24 * s, y0 + 24 * s, 7 * s, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });

      ctx.font = `600 ${Math.round(15 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(148,163,184,0.85)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.badge, x0 + cw / 2, y0 + 24 * s);

      // Typed command
      const chars = Math.floor(clamp(loopT / 1.4) * cfg.headline.length);
      const typed = cfg.headline.slice(0, Math.max(1, chars));
      const blink = Math.floor(t * 3.5) % 2 === 0;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${Math.round(28 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText('$ ', x0 + 34 * s, y0 + 82 * s);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(typed + (blink ? '▋' : ''), x0 + 70 * s, y0 + 82 * s, cw - 110 * s);

      // Output lines appearing after typing
      if (loopT > 1.0) {
        const op = easeOutCubic(clamp((loopT - 1.0) / 0.5));
        ctx.globalAlpha = op;
        ctx.font = `600 ${Math.round(21 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = cfg.primaryColor;
        drawWrappedText(ctx, cfg.subline, x0 + 34 * s, y0 + 150 * s, cw - 68 * s, 34 * s, 2);

        // Status pill
        drawBadgePill(ctx, `● ${cfg.metric}`, x0 + 34 * s, y0 + ch - 72 * s, s * 1.15, cfg.primaryColor);
      }

      ctx.restore();
      return true;
    }

    case 'card-fan-3d': {
      const fanP = easeOutBack(clamp(loopT / 0.9));
      const cx = w / 2;
      const cy = h / 2 + 30 * s;
      const cw = 260 * s;
      const ch = 330 * s;
      const labels = cfg.subline.split('·').map((x) => x.trim()).filter(Boolean);
      const cardData = [
        { title: labels[0] || '01 风格定调', angle: -0.26 * fanP, dx: -190 * s * fanP, dy: 24 * s, color: cfg.accentColor },
        { title: labels[2] || '03 光影提质感', angle: 0.26 * fanP, dx: 190 * s * fanP, dy: 24 * s, color: '#38BDF8' },
        { title: labels[1] || '02 动效控节奏', angle: 0, dx: 0, dy: -16 * s * fanP, color: cfg.primaryColor },
      ];

      ctx.save();
      // Header above fan
      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, cx, 42 * s);

      const activeIdx = Math.floor(t / 1.2) % 3;

      cardData.forEach((c, idx) => {
        ctx.save();
        ctx.translate(cx + c.dx, cy + c.dy);
        ctx.rotate(c.angle);

        roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 22 * s);
        ctx.fillStyle = 'rgba(18, 23, 36, 0.95)';
        ctx.shadowColor = idx === activeIdx ? hexToRgba(c.color, 0.5) : 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = idx === activeIdx ? 34 * s : 18 * s;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = idx === activeIdx ? c.color : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = (idx === activeIdx ? 3 : 1.5) * s;
        ctx.stroke();

        ctx.font = `800 ${Math.round(44 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = c.color;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`0${idx === 0 ? 1 : idx === 1 ? 3 : 2}`, -cw / 2 + 24 * s, -ch / 2 + 26 * s);

        ctx.font = `800 ${Math.round(28 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#F8FAFC';
        drawWrappedText(ctx, c.title, -cw / 2 + 24 * s, -10 * s, cw - 48 * s, 38 * s, 2);

        roundRectPath(ctx, -cw / 2 + 24 * s, ch / 2 - 36 * s, cw - 48 * s, 8 * s, 4 * s);
        ctx.fillStyle = hexToRgba(c.color, 0.45);
        ctx.fill();
        ctx.restore();
      });

      ctx.restore();
      return true;
    }

    case 'chapter-progress': {
      const cw = Math.min(w * 0.86, 940 * s);
      const ch = Math.min(h * 0.44, 280 * s);
      const x0 = (w - cw) / 2;
      const y0 = (h - ch) / 2;
      const steps = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const nodes = steps.length >= 2 ? steps.slice(0, 4) : ['01 痛点', '02 拆解', '03 实操', '04 导出'];
      const prog = clamp((loopT / 3.2) % 1);

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 24 * s);
      ctx.fillStyle = 'rgba(13, 18, 30, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 42 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + 30 * s, s, cfg.accentColor);

      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, x0 + pad, y0 + 78 * s);

      // Progress track
      const trackY = y0 + ch - 82 * s;
      const trackX1 = x0 + pad + 18 * s;
      const trackX2 = x0 + cw - pad - 18 * s;
      const trackW = trackX2 - trackX1;

      roundRectPath(ctx, trackX1, trackY - 4 * s, trackW, 8 * s, 4 * s);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fill();

      const fg = ctx.createLinearGradient(trackX1, 0, trackX2, 0);
      fg.addColorStop(0, cfg.primaryColor);
      fg.addColorStop(1, cfg.accentColor);
      roundRectPath(ctx, trackX1, trackY - 4 * s, trackW * prog, 8 * s, 4 * s);
      ctx.fillStyle = fg;
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 16 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      nodes.forEach((label, idx) => {
        const frac = idx / (nodes.length - 1);
        const nx = trackX1 + trackW * frac;
        const active = prog >= frac - 0.04;

        ctx.beginPath();
        ctx.arc(nx, trackY, (active ? 13 : 9) * s, 0, Math.PI * 2);
        ctx.fillStyle = active ? cfg.accentColor : '#1E293B';
        ctx.fill();
        ctx.strokeStyle = active ? '#FFFFFF' : 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2.5 * s;
        ctx.stroke();

        ctx.font = `700 ${Math.round(17 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = active ? '#FFFFFF' : 'rgba(148,163,184,0.75)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(label, nx, trackY + 22 * s);
      });

      ctx.restore();
      return true;
    }

    case 'leaderboard-bars': {
      const cw = Math.min(w * 0.84, 900 * s);
      const ch = Math.min(h * 0.68, 460 * s);
      const x0 = (w - cw) / 2;
      const y0 = (h - ch) / 2;
      const rawItems = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const fallback = ['数据可视化 94%', '玻璃观点卡 88%', '人物名片 82%', '粒子片头 76%'];
      const items = (rawItems.length >= 2 ? rawItems : fallback).slice(0, 4).map((str, i) => {
        const m = str.match(/(\d+)%/);
        const pct = m ? parseInt(m[1], 10) : 92 - i * 8;
        const name = str.replace(/\d+%/, '').trim() || `TOP ${i + 1}`;
        return { name, pct };
      });

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 24 * s);
      ctx.fillStyle = 'rgba(13, 18, 28, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 38 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + 30 * s, s, cfg.primaryColor);
      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, x0 + pad, y0 + 74 * s);

      const startY = y0 + 144 * s;
      const rowH = 72 * s;
      const barMaxW = cw - pad * 2;

      items.forEach((item, idx) => {
        const p = easeOutExpo(clamp((loopT - idx * 0.14) / 1.0));
        const ry = startY + idx * rowH;
        const currentPct = Math.round(item.pct * p);

        ctx.font = `700 ${Math.round(20 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#E2E8F0';
        ctx.textAlign = 'left';
        ctx.fillText(`#${idx + 1}  ${item.name}`, x0 + pad, ry);

        ctx.font = `800 ${Math.round(22 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = idx === 0 ? cfg.primaryColor : cfg.accentColor;
        ctx.textAlign = 'right';
        ctx.fillText(`${currentPct}%`, x0 + cw - pad, ry);

        // Bar track
        roundRectPath(ctx, x0 + pad, ry + 32 * s, barMaxW, 18 * s, 9 * s);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fill();

        const bw = Math.max(18 * s, barMaxW * (item.pct / 100) * p);
        const bg = ctx.createLinearGradient(x0 + pad, 0, x0 + pad + bw, 0);
        bg.addColorStop(0, idx === 0 ? cfg.primaryColor : cfg.accentColor);
        bg.addColorStop(1, '#FFFFFF');
        roundRectPath(ctx, x0 + pad, ry + 32 * s, bw, 18 * s, 9 * s);
        ctx.fillStyle = bg;
        ctx.fill();
      });

      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}
