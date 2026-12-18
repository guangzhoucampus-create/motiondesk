import { VfxRenderConfig } from '../data/vfxPresets';
import {
  clamp,
  drawBadgePill,
  easeOutBack,
  easeOutExpo,
  FONT_MONO,
  FONT_SANS,
  hexToRgba,
  roundRectPath,
} from './vfxHelpers';

export function renderHighImpactVfx(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  cfg: VfxRenderConfig
): boolean {
  const s = Math.min(w, h) / 720;
  const loopT = t % 4.5;
  const cx = w / 2;
  const cy = h / 2;

  switch (cfg.presetId) {
    case 'particle-swarm': {
      // 170 glowing orbital vortex particles
      const count = 170;
      ctx.save();
      for (let i = 0; i < count; i++) {
        const seed = i * 137.508;
        const baseR = (70 + ((i * 29) % 340)) * s;
        const speed = 0.35 + (i % 7) * 0.14;
        const ang = seed + t * speed * (i % 2 === 0 ? 1 : -0.7);
        const pulseR = baseR * (0.86 + 0.18 * Math.sin(t * 1.8 + i));
        const px = cx + Math.cos(ang) * pulseR * 1.45;
        const py = cy + Math.sin(ang) * pulseR * 0.85;
        const r = (1.5 + (i % 4) * 1.1) * s;

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        const col = i % 3 === 0 ? cfg.accentColor : cfg.primaryColor;
        ctx.fillStyle = hexToRgba(col, 0.35 + 0.55 * Math.abs(Math.sin(t * 2 + i)));
        ctx.fill();
      }

      // Glowing center energy halo
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 240 * s);
      halo.addColorStop(0, hexToRgba(cfg.primaryColor, 0.32));
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Center kinetic title
      const p = easeOutBack(clamp(loopT / 0.85));
      ctx.translate(cx, cy);
      ctx.scale(0.82 + 0.18 * p, 0.82 + 0.18 * p);

      drawBadgePill(ctx, cfg.badge, 0, -96 * s, s, cfg.accentColor, 'center');

      ctx.font = `900 ${Math.round(68 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 32 * s;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, 0, 0, w * 0.84);
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(20 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, 0, 66 * s, w * 0.82);

      ctx.restore();
      return true;
    }

    case 'cyber-glitch': {
      ctx.save();
      const burst = Math.sin(t * 8) > 0.55 || Math.sin(t * 17) > 0.85;
      const jitterX = burst ? Math.sin(t * 95) * 14 * s : 0;
      const jitterY = burst ? Math.cos(t * 80) * 4 * s : 0;

      // Digital glitch blocks
      if (burst) {
        for (let i = 0; i < 8; i++) {
          const bx = ((i * 197 + Math.floor(t * 40) * 73) % w);
          const by = ((i * 113 + Math.floor(t * 30) * 41) % h);
          const bw = (40 + (i % 4) * 55) * s;
          const bh = (6 + (i % 3) * 8) * s;
          ctx.fillStyle = hexToRgba(i % 2 === 0 ? cfg.primaryColor : cfg.accentColor, 0.35);
          ctx.fillRect(bx, by, bw, bh);
        }
      }

      // RGB Channel Split Headline
      ctx.font = `900 ${Math.round(74 * s)}px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const split = burst ? 10 * s : 3.5 * s;
      ctx.fillStyle = hexToRgba(cfg.accentColor, 0.85);
      ctx.fillText(cfg.headline, cx - split + jitterX, cy - 10 * s + jitterY, w * 0.86);

      ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.85);
      ctx.fillText(cfg.headline, cx + split - jitterX * 0.5, cy - 10 * s - jitterY, w * 0.86);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cfg.headline, cx, cy - 10 * s, w * 0.86);

      // Horizontal slice bar overlay
      if (burst) {
        ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.25);
        ctx.fillRect(0, cy - 28 * s, w, 12 * s);
      }

      drawBadgePill(ctx, `${cfg.badge} // ${cfg.metric}`, cx, cy - 110 * s, s, cfg.accentColor, 'center');

      ctx.font = `600 ${Math.round(22 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
      ctx.fillText(cfg.subline, cx, cy + 62 * s, w * 0.82);

      // Subtle CRT scanlines
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      for (let y = 0; y < h; y += 5) {
        ctx.fillRect(0, y, w, 1.5);
      }

      ctx.restore();
      return true;
    }

    case 'liquid-neon-border': {
      const cw = Math.min(w * 0.8, 820 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const p = easeOutExpo(clamp(loopT / 0.8));

      ctx.save();
      // Rotating neon conic border simulated via rotating linear gradient + glow
      const ang = t * 1.8;
      const gx = Math.cos(ang) * cw * 0.7;
      const gy = Math.sin(ang) * ch * 0.7;
      const grad = ctx.createLinearGradient(cx - gx, cy - gy, cx + gx, cy + gy);
      grad.addColorStop(0, cfg.primaryColor);
      grad.addColorStop(0.35, cfg.accentColor);
      grad.addColorStop(0.65, '#FFFFFF');
      grad.addColorStop(1, cfg.primaryColor);

      roundRectPath(ctx, x0 - 4 * s, y0 - 4 * s, cw + 8 * s, ch + 8 * s, 30 * s);
      ctx.fillStyle = grad;
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 38 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Obsidian inner card
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = '#0A0D14';
      ctx.fill();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, y0 + 48 * s, s, cfg.accentColor, 'center');

      ctx.font = `900 ${Math.round(54 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = p;
      ctx.fillText(cfg.headline, cx, cy + 6 * s, cw - 72 * s);

      ctx.font = `500 ${Math.round(21 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(203, 213, 225, 0.85)';
      ctx.fillText(cfg.subline, cx, cy + 76 * s, cw - 72 * s);

      ctx.restore();
      return true;
    }

    case 'hud-radar': {
      const r = Math.min(w, h) * 0.34;
      ctx.save();
      ctx.translate(cx, cy);

      // Concentric HUD rings
      [0.35, 0.65, 1.0].forEach((frac, idx) => {
        ctx.beginPath();
        ctx.arc(0, 0, r * frac, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(cfg.primaryColor, idx === 2 ? 0.5 : 0.24);
        ctx.lineWidth = (idx === 2 ? 2 : 1.2) * s;
        if (idx === 1) ctx.setLineDash([6 * s, 6 * s]);
        else ctx.setLineDash([]);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Crosshairs
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.22);
      ctx.lineWidth = 1 * s;
      ctx.beginPath();
      ctx.moveTo(-r * 1.15, 0);
      ctx.lineTo(r * 1.15, 0);
      ctx.moveTo(0, -r * 1.15);
      ctx.lineTo(0, r * 1.15);
      ctx.stroke();

      // Rotating radar sweep cone
      const sweepAng = t * 2.1;
      for (let i = 0; i < 16; i++) {
        const a1 = sweepAng - (i + 1) * 0.05;
        const a2 = sweepAng - i * 0.05;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, a1, a2);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(cfg.primaryColor, (1 - i / 16) * 0.28);
        ctx.fill();
      }

      // Leading radar needle
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(sweepAng) * r, Math.sin(sweepAng) * r);
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      // Animated corner targeting brackets
      const lock = easeOutBack(clamp(loopT / 0.7));
      const bw = Math.min(w * 0.72, 680 * s) * (1.18 - 0.18 * lock);
      const bh = 180 * s * (1.18 - 0.18 * lock);
      const leg = 26 * s;
      ctx.strokeStyle = cfg.accentColor;
      ctx.lineWidth = 3.5 * s;
      [
        [-bw / 2, -bh / 2, 1, 1],
        [bw / 2, -bh / 2, -1, 1],
        [-bw / 2, bh / 2, 1, -1],
        [bw / 2, bh / 2, -1, -1],
      ].forEach(([bx, by, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(bx + dx * leg, by);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx, by + dy * leg);
        ctx.stroke();
      });

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, 0, -bh / 2 - 44 * s, s, cfg.accentColor, 'center');

      ctx.font = `900 ${Math.round(44 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, 0, -8 * s, bw - 36 * s);

      ctx.font = `600 ${Math.round(16 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(cfg.subline, 0, 42 * s, bw - 36 * s);

      ctx.restore();
      return true;
    }

    case 'audio-spectrum': {
      const bars = 32;
      const totalW = Math.min(w * 0.84, 900 * s);
      const gap = 8 * s;
      const barW = (totalW - gap * (bars - 1)) / bars;
      const startX = cx - totalW / 2;
      const baseY = cy + 95 * s;

      ctx.save();
      // Pulsing bass ring behind title
      const bass = 0.5 + 0.5 * Math.sin(t * 7.5);
      ctx.beginPath();
      ctx.arc(cx, cy - 50 * s, (90 + bass * 38) * s, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(cfg.accentColor, 0.32 * (1 - bass * 0.5));
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, cy - 165 * s, s, cfg.primaryColor, 'center');

      ctx.font = `900 ${Math.round(48 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, cx, cy - 75 * s, w * 0.85);

      ctx.font = `600 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, cx, cy - 22 * s, w * 0.85);

      // Mirrored 32-bar neon spectrum
      for (let i = 0; i < bars; i++) {
        const norm = 1 - Math.abs(i - bars / 2) / (bars / 2);
        const wave =
          Math.abs(Math.sin(t * 5.2 + i * 0.45)) * 0.65 +
          Math.abs(Math.cos(t * 3.1 - i * 0.28)) * 0.35;
        const bh = (22 + wave * 118 * (0.4 + 0.6 * norm)) * s;
        const bx = startX + i * (barW + gap);

        const g = ctx.createLinearGradient(0, baseY - bh, 0, baseY + bh * 0.45);
        g.addColorStop(0, cfg.primaryColor);
        g.addColorStop(0.65, cfg.accentColor);
        g.addColorStop(1, hexToRgba(cfg.accentColor, 0.12));

        roundRectPath(ctx, bx, baseY - bh, barW, bh, barW / 2);
        ctx.fillStyle = g;
        ctx.fill();

        // Mirror reflection below
        roundRectPath(ctx, bx, baseY + 6 * s, barW, bh * 0.36, barW / 2);
        ctx.fillStyle = hexToRgba(cfg.accentColor, 0.26);
        ctx.fill();
      }

      ctx.restore();
      return true;
    }

    case 'volumetric-rays': {
      ctx.save();
      // Diagonal volumetric Tyndall light beams
      for (let i = 0; i < 4; i++) {
        const offset = Math.sin(t * 0.7 + i * 1.4) * 90 * s;
        const bx = w * (0.12 + i * 0.24) + offset;
        ctx.save();
        ctx.translate(bx, -40 * s);
        ctx.rotate(-0.34);
        const bw = (90 + i * 26) * s;
        const g = ctx.createLinearGradient(0, 0, 0, h * 1.3);
        g.addColorStop(0, hexToRgba(cfg.primaryColor, 0.34));
        g.addColorStop(0.6, hexToRgba(cfg.accentColor, 0.12));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(-bw / 2, 0, bw, h * 1.35);
        ctx.restore();
      }

      // Floating luminous dust motes
      for (let i = 0; i < 42; i++) {
        const mx = ((i * 173 + t * (16 + (i % 5) * 6)) % (w + 40)) - 20;
        const my = ((i * 97 - t * (12 + (i % 4) * 5)) % (h + 40) + h + 40) % (h + 40) - 20;
        const mr = (1.6 + (i % 4) * 1.1) * s;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(cfg.accentColor, 0.3 + 0.55 * Math.abs(Math.sin(t * 1.6 + i)));
        ctx.fill();
      }

      // Cinematic tracked-out title
      const p = easeOutExpo(clamp(loopT / 1.2));
      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, cy - 115 * s, s, cfg.primaryColor, 'center');

      ctx.font = `800 ${Math.round(58 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.65);
      ctx.shadowBlur = 28 * s;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.25 + 0.75 * p;
      ctx.fillText(cfg.headline, cx, cy - 6 * s, w * 0.86);
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(cfg.subline, cx, cy + 62 * s, w * 0.82);

      ctx.restore();
      return true;
    }

    case 'holo-prism': {
      const cw = Math.min(w * 0.8, 820 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      const baseGrad = ctx.createLinearGradient(x0, y0, x0 + cw, y0 + ch);
      baseGrad.addColorStop(0, 'rgba(24, 28, 46, 0.96)');
      baseGrad.addColorStop(1, 'rgba(13, 16, 30, 0.96)');
      ctx.fillStyle = baseGrad;
      ctx.fill();

      // Animated rainbow holographic foil sweep
      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.clip();
      const sweep = Math.sin(t * 1.4) * cw * 0.45;
      const holo = ctx.createLinearGradient(x0 + sweep, y0, x0 + cw * 0.75 + sweep, y0 + ch);
      holo.addColorStop(0, 'rgba(244, 63, 94, 0.0)');
      holo.addColorStop(0.25, 'rgba(244, 63, 94, 0.28)');
      holo.addColorStop(0.45, 'rgba(250, 204, 21, 0.25)');
      holo.addColorStop(0.65, 'rgba(56, 189, 248, 0.32)');
      holo.addColorStop(0.85, 'rgba(192, 132, 252, 0.28)');
      holo.addColorStop(1, 'rgba(192, 132, 252, 0.0)');
      ctx.fillStyle = holo;
      ctx.fillRect(x0, y0, cw, ch);
      ctx.restore();

      // Iridescent border
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      const bGrad = ctx.createLinearGradient(x0, y0, x0 + cw, y0 + ch);
      bGrad.addColorStop(0, '#F43F5E');
      bGrad.addColorStop(0.35, '#FACC15');
      bGrad.addColorStop(0.68, '#38BDF8');
      bGrad.addColorStop(1, '#C084FC');
      ctx.strokeStyle = bGrad;
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, y0 + 48 * s, s, cfg.accentColor, 'center');

      ctx.font = `900 ${Math.round(52 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, cx, cy + 4 * s, cw - 64 * s);

      ctx.font = `500 ${Math.round(21 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(226,232,240,0.88)';
      ctx.fillText(cfg.subline, cx, cy + 72 * s, cw - 64 * s);

      ctx.restore();
      return true;
    }

    case 'kinetic-slam': {
      const beatT = t % 1.8;
      const slamP = clamp(beatT / 0.22);
      const scale = 2.1 - 1.1 * easeOutExpo(slamP);
      const shake = beatT > 0.18 && beatT < 0.38 ? Math.sin(beatT * 140) * 8 * s : 0;

      ctx.save();
      ctx.translate(cx + shake, cy + shake * 0.5);

      // Expanding concentric shockwave rings
      if (beatT > 0.16) {
        const ringP = clamp((beatT - 0.16) / 0.9);
        [0, 0.14].forEach((delay, idx) => {
          const rp = clamp((ringP - delay) / 0.85);
          if (rp > 0 && rp < 1) {
            ctx.beginPath();
            ctx.arc(0, 0, rp * Math.max(w, h) * 0.52, 0, Math.PI * 2);
            ctx.strokeStyle = hexToRgba(idx === 0 ? cfg.primaryColor : cfg.accentColor, (1 - rp) * 0.8);
            ctx.lineWidth = (10 * (1 - rp) + 1) * s;
            ctx.stroke();
          }
        });
      }

      // Radial speed lines
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2;
        const r1 = (170 + (i % 3) * 40) * s;
        const r2 = Math.max(w, h) * 0.65;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
        ctx.strokeStyle = hexToRgba(cfg.accentColor, 0.22);
        ctx.lineWidth = 2 * s;
        ctx.stroke();
      }

      ctx.scale(scale, scale);
      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, 0, -104 * s, s, cfg.accentColor, 'center');

      ctx.font = `900 ${Math.round(74 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 24 * s;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, 0, 0, w * 0.84);
      ctx.shadowBlur = 0;

      ctx.font = `700 ${Math.round(20 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, 0, 68 * s, w * 0.8);

      ctx.restore();
      return true;
    }

    case 'film-burn-35mm': {
      ctx.save();
      // Animated warm organic light-leak burn waves
      const leakX = w * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.1)));
      const leak = ctx.createRadialGradient(leakX, h * 0.3, 0, leakX, h * 0.3, Math.max(w, h) * 0.58);
      leak.addColorStop(0, hexToRgba(cfg.primaryColor, 0.42));
      leak.addColorStop(0.45, hexToRgba(cfg.accentColor, 0.24));
      leak.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = leak;
      ctx.fillRect(0, 0, w, h);

      // Running 35mm side film strips & sprockets
      const stripW = 54 * s;
      ctx.fillStyle = 'rgba(0,0,0,0.78)';
      ctx.fillRect(0, 0, stripW, h);
      ctx.fillRect(w - stripW, 0, stripW, h);

      const holeH = 26 * s;
      const holeGap = 52 * s;
      const scroll = (t * 95 * s) % holeGap;
      ctx.fillStyle = 'rgba(255,245,230,0.22)';
      for (let y = -holeGap + scroll; y < h + holeGap; y += holeGap) {
        roundRectPath(ctx, 14 * s, y, 26 * s, holeH, 4 * s);
        ctx.fill();
        roundRectPath(ctx, w - 40 * s, y, 26 * s, holeH, 4 * s);
        ctx.fill();
      }

      // Film frame border
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.55);
      ctx.lineWidth = 2 * s;
      ctx.strokeRect(stripW + 18 * s, 28 * s, w - (stripW + 18 * s) * 2, h - 56 * s);

      // Running timecode
      const frames = Math.floor(t * 24) % 24;
      const secs = Math.floor(t) % 60;
      const tc = `TC 00:00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
      ctx.font = `700 ${Math.round(16 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`KODAK 400 · ${tc}`, stripW + 36 * s, 44 * s);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(54 * s)}px Georgia, ${FONT_SANS}`;
      ctx.fillStyle = '#FFF8EB';
      ctx.fillText(cfg.headline, cx, cy - 8 * s, w * 0.72);

      ctx.font = `600 ${Math.round(19 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(cfg.subline, cx, cy + 54 * s, w * 0.7);

      ctx.restore();
      return true;
    }

    case 'starfield-warp': {
      ctx.save();
      const stars = 140;
      for (let i = 0; i < stars; i++) {
        const ang = (i * 2.39996) % (Math.PI * 2);
        const prog = ((t * (0.45 + (i % 5) * 0.12) + i * 0.07) % 1);
        const r1 = Math.pow(prog, 2.2) * Math.max(w, h) * 0.75;
        const r2 = Math.pow(Math.min(1, prog + 0.09), 2.2) * Math.max(w, h) * 0.75;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        ctx.strokeStyle = hexToRgba(i % 4 === 0 ? cfg.accentColor : cfg.primaryColor, prog * 0.95);
        ctx.lineWidth = (1 + prog * 2.6) * s;
        ctx.stroke();
      }

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, cy - 105 * s, s, cfg.primaryColor, 'center');

      ctx.font = `900 ${Math.round(62 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 32 * s;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, cx, cy - 4 * s, w * 0.84);
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(20 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, cx, cy + 60 * s, w * 0.82);

      ctx.restore();
      return true;
    }

    case 'energy-ripple': {
      ctx.save();
      // 5 concentric pulsing sonic energy rings
      for (let i = 0; i < 5; i++) {
        const rp = (t * 0.48 + i * 0.2) % 1;
        const rad = (48 + rp * Math.min(w, h) * 0.46);
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(i % 2 === 0 ? cfg.primaryColor : cfg.accentColor, (1 - rp) * 0.85);
        ctx.lineWidth = (6 * (1 - rp) + 1.5) * s;
        ctx.stroke();
      }

      // Glowing core circle
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 130 * s);
      core.addColorStop(0, hexToRgba(cfg.primaryColor, 0.35));
      core.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, 130 * s, 0, Math.PI * 2);
      ctx.fill();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, cy - 100 * s, s, cfg.primaryColor, 'center');

      ctx.font = `900 ${Math.round(58 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 24 * s;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, cx, cy, w * 0.84);
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(19 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, cx, cy + 62 * s, w * 0.82);

      ctx.restore();
      return true;
    }

    case 'matrix-rain': {
      ctx.save();
      const glyphs = '01アイウエオカキクケコABCDEF#$%';
      const fontSize = Math.max(12, Math.round(18 * s));
      const cols = Math.floor(w / (fontSize * 1.35));
      ctx.font = `700 ${fontSize}px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      for (let c = 0; c < cols; c++) {
        const colX = (c + 0.5) * (w / cols);
        const speed = 110 + (c * 37) % 140;
        const headY = ((t * speed * s + c * 93) % (h + 240 * s)) - 120 * s;
        const trail = 9;
        for (let k = 0; k < trail; k++) {
          const gy = headY - k * fontSize * 1.15;
          if (gy < -fontSize || gy > h) continue;
          const ch = glyphs[(c * 7 + k * 3 + Math.floor(t * 10)) % glyphs.length];
          ctx.fillStyle =
            k === 0
              ? '#FFFFFF'
              : hexToRgba(k < 3 ? cfg.accentColor : cfg.primaryColor, (1 - k / trail) * 0.78);
          ctx.fillText(ch, colX, gy);
        }
      }

      // Floating cyber title plate in center
      const pw = Math.min(w * 0.78, 760 * s);
      const ph = 220 * s;
      roundRectPath(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 20 * s);
      ctx.fillStyle = 'rgba(4, 12, 9, 0.88)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.75);
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, cy - ph / 2 + 28 * s, s, cfg.primaryColor, 'center');

      ctx.font = `900 ${Math.round(50 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 20 * s;
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline, cx, cy + 8 * s, pw - 54 * s);
      ctx.shadowBlur = 0;

      ctx.font = `600 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.fillText(cfg.subline, cx, cy + 68 * s, pw - 54 * s);

      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}
