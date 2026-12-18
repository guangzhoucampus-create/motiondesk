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

export function renderExtraPackagingCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  cfg: VfxRenderConfig
): boolean {
  const s = Math.min(w, h) / 720;
  const loopT = t % 4.8;
  const cx = w / 2;
  const cy = h / 2;

  switch (cfg.presetId) {
    // 1. 微信 / 聊天气泡对话卡
    case 'chat-bubble-dialog': {
      const cw = Math.min(w * 0.82, 820 * s);
      const ch = Math.min(h * 0.68, 460 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const replies = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const msg1 = cfg.headline;
      const msg2 = replies[0] || '用 MotionDesk 改完文案 10 秒直接导出透明底视频';
      const msg3 = replies[1] || '太效率了，直接拖进剪映开剪！';

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(13, 18, 28, 0.94)';
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 32 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRgba(cfg.accentColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Header bar
      const pad = 32 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + 24 * s, s, cfg.primaryColor);
      ctx.font = `600 ${Math.round(15 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.metric, x0 + cw - pad, y0 + 39 * s);

      const drawBubble = (
        text: string,
        side: 'left' | 'right',
        by: number,
        delay: number,
        bgCol: string,
        txtCol: string
      ) => {
        const p = easeOutBack(clamp((loopT - delay) / 0.45));
        if (p <= 0.01) return;
        const bw = Math.min(cw - pad * 2 - 64 * s, 540 * s);
        const bh = 84 * s;
        const bx = side === 'left' ? x0 + pad : x0 + cw - pad - bw;

        ctx.save();
        ctx.translate(side === 'left' ? bx : bx + bw, by + bh / 2);
        ctx.scale(p, p);
        ctx.translate(side === 'left' ? -bx : -(bx + bw), -(by + bh / 2));

        roundRectPath(ctx, bx, by, bw, bh, 18 * s);
        ctx.fillStyle = bgCol;
        ctx.fill();

        ctx.font = `700 ${Math.round(22 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = txtCol;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        drawWrappedText(ctx, text, bx + 20 * s, by + 16 * s, bw - 40 * s, 28 * s, 2);
        ctx.restore();
      };

      drawBubble(msg1, 'left', y0 + 86 * s, 0.1, 'rgba(30, 41, 59, 0.95)', '#F8FAFC');
      drawBubble(msg2, 'right', y0 + 188 * s, 0.9, cfg.primaryColor, '#05150C');
      drawBubble(msg3, 'left', y0 + 290 * s, 1.85, 'rgba(30, 41, 59, 0.95)', '#F8FAFC');

      // Animated typing indicator '...' at bottom
      const typingY = y0 + ch - 42 * s;
      ctx.font = `600 ${Math.round(15 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(148,163,184,0.85)';
      ctx.textAlign = 'left';
      ctx.fillText('对方正在输入', x0 + pad, typingY);
      for (let i = 0; i < 3; i++) {
        const bounce = Math.sin(t * 7 - i * 0.9) * 4 * s;
        ctx.beginPath();
        ctx.arc(x0 + pad + 114 * s + i * 12 * s, typingY + bounce, 3.2 * s, 0, Math.PI * 2);
        ctx.fillStyle = cfg.accentColor;
        ctx.fill();
      }

      ctx.restore();
      return true;
    }

    // 2. 手机灵动通知弹窗
    case 'iphone-notification': {
      const cw = Math.min(w * 0.82, 780 * s);
      const ch = 168 * s;
      const slide = easeOutBack(clamp(loopT / 0.65));
      const y0 = 64 * s + (1 - slide) * -190 * s;
      const x0 = cx - cw / 2;

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 32 * s);
      ctx.fillStyle = 'rgba(20, 26, 38, 0.94)';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.38);
      ctx.shadowBlur = 36 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Glowing border
      const bg = ctx.createLinearGradient(x0, y0, x0 + cw, y0 + ch);
      bg.addColorStop(0, cfg.primaryColor);
      bg.addColorStop(1, cfg.accentColor);
      ctx.strokeStyle = bg;
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      // App icon square
      const iconS = 84 * s;
      const ix = x0 + 32 * s;
      const iy = y0 + (ch - iconS) / 2;
      roundRectPath(ctx, ix, iy, iconS, iconS, 20 * s);
      ctx.fillStyle = bg;
      ctx.fill();

      ctx.font = `900 ${Math.round(30 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = '#0A0C10';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.metric, ix + iconS / 2, iy + iconS / 2 + 1 * s);

      // Text content
      const tx = ix + iconS + 26 * s;
      const maxTW = cw - iconS - 96 * s;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${Math.round(15 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(cfg.badge, tx, y0 + 28 * s);

      ctx.font = `800 ${Math.round(28 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cfg.headline, tx, y0 + 56 * s, maxTW);

      ctx.font = `500 ${Math.round(19 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203, 213, 225, 0.88)';
      ctx.fillText(cfg.subline, tx, y0 + 100 * s, maxTW);

      // Subtle home indicator pill below
      roundRectPath(ctx, cx - 70 * s, y0 + ch + 16 * s, 140 * s, 6 * s, 3 * s);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fill();

      ctx.restore();
      return true;
    }

    // 3. 搜索框联想直达卡
    case 'search-bar-reveal': {
      const cw = Math.min(w * 0.84, 840 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - 170 * s;
      const items = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const suggestions = items.length >= 2 ? items.slice(0, 3) : [
        'MotionDesk 一键导出透明底卡片',
        '剪映绿幕抠像 3 秒合成',
        '30 套爆款动态包装',
      ];

      ctx.save();
      // Search bar box
      const barH = 82 * s;
      roundRectPath(ctx, x0, y0, cw, barH, 20 * s);
      ctx.fillStyle = 'rgba(15, 21, 34, 0.96)';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.3);
      ctx.shadowBlur = 28 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      // Magnifying glass icon
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 3.5 * s;
      ctx.beginPath();
      ctx.arc(x0 + 40 * s, y0 + 38 * s, 12 * s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x0 + 49 * s, y0 + 47 * s);
      ctx.lineTo(x0 + 58 * s, y0 + 56 * s);
      ctx.stroke();

      // Typed query
      const typedLen = Math.max(1, Math.floor(clamp(loopT / 1.2) * cfg.headline.length));
      const blink = Math.floor(t * 4) % 2 === 0;
      ctx.font = `700 ${Math.round(28 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.headline.slice(0, typedLen) + (blink ? '|' : ''), x0 + 76 * s, y0 + barH / 2, cw - 170 * s);

      // Shortcut pill
      drawBadgePill(ctx, cfg.metric, x0 + cw - 86 * s, y0 + 26 * s, s, cfg.accentColor);

      // Dropdown panel
      const dropP = easeOutExpo(clamp((loopT - 0.8) / 0.55));
      if (dropP > 0.02) {
        const dropH = 236 * s * dropP;
        ctx.save();
        roundRectPath(ctx, x0, y0 + barH + 14 * s, cw, dropH, 20 * s);
        ctx.fillStyle = 'rgba(13, 18, 30, 0.95)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 1.5 * s;
        ctx.stroke();
        ctx.clip();

        const activeRow = Math.floor(Math.max(0, loopT - 1.3) / 0.9) % suggestions.length;
        suggestions.forEach((txt, idx) => {
          const ry = y0 + barH + 28 * s + idx * 68 * s;
          const isAct = idx === activeRow;
          if (isAct) {
            roundRectPath(ctx, x0 + 16 * s, ry, cw - 32 * s, 56 * s, 12 * s);
            ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.22);
            ctx.fill();
          }
          ctx.font = `700 ${Math.round(22 * s)}px ${FONT_SANS}`;
          ctx.fillStyle = isAct ? '#FFFFFF' : 'rgba(203,213,225,0.82)';
          ctx.fillText(`↗  ${txt}`, x0 + 36 * s, ry + 28 * s, cw - 72 * s);
        });
        ctx.restore();
      }

      ctx.restore();
      return true;
    }

    // 4. 三档方案 / 价格对比卡
    case 'pricing-tier-card': {
      const tiersRaw = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const t1 = tiersRaw[0] || '外包定制 ¥3000/条';
      const t2 = tiersRaw[1] || 'MotionDesk 免费直出';
      const t3 = tiersRaw[2] || '传统模板 ¥199/月';

      const cardW = Math.min(w * 0.27, 290 * s);
      const cardH = Math.min(h * 0.56, 360 * s);
      const gap = 22 * s;
      const totalW = cardW * 3 + gap * 2;
      const startX = cx - totalW / 2;

      ctx.save();
      ctx.font = `800 ${Math.round(36 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, cx, 36 * s, w * 0.88);

      const list = [
        { label: 'BASIC', title: t1, hero: false, delay: 0.1 },
        { label: cfg.badge, title: t2, hero: true, delay: 0.25 },
        { label: 'PRO', title: t3, hero: false, delay: 0.4 },
      ];

      list.forEach((item, idx) => {
        const p = easeOutBack(clamp((loopT - item.delay) / 0.55));
        const bx = startX + idx * (cardW + gap);
        const elevate = item.hero ? -24 * s : 10 * s;
        const by = cy - cardH / 2 + 34 * s + elevate + (1 - p) * 80 * s;

        ctx.save();
        ctx.globalAlpha = clamp(p);
        roundRectPath(ctx, bx, by, cardW, cardH, 22 * s);
        ctx.fillStyle = item.hero ? 'rgba(20, 26, 40, 0.98)' : 'rgba(13, 17, 26, 0.9)';
        if (item.hero) {
          ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.45);
          ctx.shadowBlur = 34 * s;
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = item.hero ? cfg.primaryColor : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = (item.hero ? 3 : 1.5) * s;
        ctx.stroke();

        drawBadgePill(ctx, item.label, bx + cardW / 2, by + 26 * s, s * 0.92, item.hero ? cfg.primaryColor : cfg.accentColor, 'center');

        if (item.hero) {
          ctx.font = `900 ${Math.round(52 * s)}px ${FONT_MONO}`;
          ctx.fillStyle = cfg.primaryColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(cfg.metric, bx + cardW / 2, by + 84 * s);
        }

        ctx.font = `800 ${Math.round(24 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        drawWrappedText(
          ctx,
          item.title,
          bx + cardW / 2,
          by + (item.hero ? 164 : 112) * s,
          cardW - 32 * s,
          34 * s,
          3
        );

        roundRectPath(ctx, bx + 26 * s, by + cardH - 48 * s, cardW - 52 * s, 10 * s, 5 * s);
        ctx.fillStyle = item.hero ? cfg.primaryColor : 'rgba(255,255,255,0.14)';
        ctx.fill();
        ctx.restore();
      });

      ctx.restore();
      return true;
    }

    // 5. 六边形能力雷达评分卡
    case 'radar-score-card': {
      const cw = Math.min(w * 0.86, 920 * s);
      const ch = Math.min(h * 0.68, 460 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const expand = easeOutExpo(clamp(loopT / 1.1));

      const raw = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const fallback = ['颜值 96', '流畅 98', '实用 95', '效率 99', '导出 94', '创意 92'];
      const axes = (raw.length >= 6 ? raw : fallback).slice(0, 6).map((str) => {
        const m = str.match(/(\d+)/);
        const val = m ? Math.min(100, parseInt(m[1], 10)) / 100 : 0.9;
        const label = str.replace(/\d+/g, '').trim() || '维度';
        return { label, val };
      });

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(11, 16, 28, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Left hexagon radar
      const rx = x0 + cw * 0.31;
      const ry = cy + 12 * s;
      const R = Math.min(cw * 0.2, ch * 0.34);

      [0.33, 0.66, 1.0].forEach((ring) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
          const px = rx + Math.cos(ang) * R * ring;
          const py = ry + Math.sin(ang) * R * ring;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 1.2 * s;
        ctx.stroke();
      });

      // Data polygon
      ctx.beginPath();
      const pts: { x: number; y: number }[] = [];
      axes.forEach((ax, i) => {
        const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
        const px = rx + Math.cos(ang) * R * ax.val * expand;
        const py = ry + Math.sin(ang) * R * ax.val * expand;
        pts.push({ x: px, y: py });
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);

        // Label
        const lx = rx + Math.cos(ang) * (R + 28 * s);
        const ly = ry + Math.sin(ang) * (R + 26 * s);
        ctx.font = `700 ${Math.round(16 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#E2E8F0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ax.label, lx, ly);
      });
      ctx.closePath();
      ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.28);
      ctx.fill();
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      pts.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5 * s, 0, Math.PI * 2);
        ctx.fillStyle = cfg.accentColor;
        ctx.fill();
      });

      // Right big score panel
      const infoX = x0 + cw * 0.56;
      drawBadgePill(ctx, cfg.badge, infoX, y0 + 54 * s, s, cfg.accentColor);

      ctx.font = `900 ${Math.round(92 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.shadowColor = hexToRgba(cfg.accentColor, 0.55);
      ctx.shadowBlur = 24 * s;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.metric, infoX, y0 + 108 * s);
      ctx.shadowBlur = 0;

      ctx.font = `800 ${Math.round(32 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      drawWrappedText(ctx, cfg.headline, infoX, y0 + 220 * s, cw * 0.39, 42 * s, 2);

      ctx.restore();
      return true;
    }

    // 6. 高燃倒计时悬念揭晓卡
    case 'countdown-reveal': {
      ctx.save();
      if (loopT < 2.4) {
        const stepIdx = Math.floor(loopT / 0.8); // 0->3, 1->2, 2->1
        const num = 3 - stepIdx;
        const localP = (loopT % 0.8) / 0.8;
        const R = 135 * s;

        // Outer track
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 10 * s;
        ctx.stroke();

        // Animated countdown arc
        ctx.beginPath();
        ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - localP));
        ctx.strokeStyle = cfg.primaryColor;
        ctx.lineWidth = 10 * s;
        ctx.shadowColor = cfg.primaryColor;
        ctx.shadowBlur = 24 * s;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Popping big digit
        const sc = 1.45 - 0.45 * easeOutExpo(localP * 1.6);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);
        ctx.font = `900 ${Math.round(136 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(num), 0, 4 * s);
        ctx.restore();

        drawBadgePill(ctx, cfg.badge, cx, cy - R - 64 * s, s, cfg.accentColor, 'center');
      } else {
        // Shockwave headline reveal!
        const rp = clamp((loopT - 2.4) / 0.9);
        const pop = easeOutBack(clamp((loopT - 2.4) / 0.45));

        ctx.beginPath();
        ctx.arc(cx, cy, rp * Math.max(w, h) * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(cfg.accentColor, (1 - rp) * 0.85);
        ctx.lineWidth = (12 * (1 - rp) + 1) * s;
        ctx.stroke();

        ctx.translate(cx, cy);
        ctx.scale(0.8 + 0.2 * pop, 0.8 + 0.2 * pop);
        drawBadgePill(ctx, cfg.metric, 0, -98 * s, s, cfg.accentColor, 'center');

        ctx.font = `900 ${Math.round(64 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = cfg.primaryColor;
        ctx.shadowBlur = 28 * s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.headline, 0, 0, w * 0.84);
        ctx.shadowBlur = 0;

        ctx.font = `600 ${Math.round(21 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = cfg.accentColor;
        ctx.fillText(cfg.subline, 0, 66 * s, w * 0.82);
      }
      ctx.restore();
      return true;
    }

    // 7. K 线 / 营收暴涨走势卡
    case 'stock-surge-chart': {
      const cw = Math.min(w * 0.86, 920 * s);
      const ch = Math.min(h * 0.68, 460 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const p = easeOutExpo(clamp(loopT / 1.6));

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 24 * s);
      ctx.fillStyle = 'rgba(10, 16, 24, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 38 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + 28 * s, s, cfg.primaryColor);

      ctx.font = `900 ${Math.round(52 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.metric, x0 + cw - pad, y0 + 24 * s);

      ctx.font = `800 ${Math.round(30 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(cfg.headline, x0 + pad, y0 + 74 * s);

      // Candlestick + area curve
      const gx = x0 + pad;
      const gy = y0 + 135 * s;
      const gw = cw - pad * 2;
      const gh = ch - 185 * s;

      const pts = [0.15, 0.22, 0.19, 0.34, 0.31, 0.48, 0.56, 0.52, 0.71, 0.82, 0.94];
      const visibleCount = Math.max(2, Math.floor(pts.length * p));
      const stepX = gw / (pts.length - 1);

      // Gradient area under curve
      ctx.beginPath();
      ctx.moveTo(gx, gy + gh);
      for (let i = 0; i < visibleCount; i++) {
        ctx.lineTo(gx + i * stepX, gy + gh * (1 - pts[i]));
      }
      ctx.lineTo(gx + (visibleCount - 1) * stepX, gy + gh);
      ctx.closePath();
      const ag = ctx.createLinearGradient(0, gy, 0, gy + gh);
      ag.addColorStop(0, hexToRgba(cfg.primaryColor, 0.35));
      ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag;
      ctx.fill();

      // Candlesticks
      for (let i = 0; i < visibleCount; i++) {
        const px = gx + i * stepX;
        const py = gy + gh * (1 - pts[i]);
        const up = i === 0 || pts[i] >= pts[i - 1];
        ctx.strokeStyle = up ? cfg.primaryColor : '#F43F5E';
        ctx.lineWidth = 2 * s;
        ctx.beginPath();
        ctx.moveTo(px, py - 18 * s);
        ctx.lineTo(px, py + 22 * s);
        ctx.stroke();

        roundRectPath(ctx, px - 6 * s, py - 8 * s, 12 * s, 18 * s, 2 * s);
        ctx.fillStyle = up ? cfg.primaryColor : '#F43F5E';
        ctx.fill();
      }

      // Main glowing line
      ctx.beginPath();
      for (let i = 0; i < visibleCount; i++) {
        const px = gx + i * stepX;
        const py = gy + gh * (1 - pts[i]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3 * s;
      ctx.shadowColor = cfg.primaryColor;
      ctx.shadowBlur = 14 * s;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Peak pulsing dot
      const lastX = gx + (visibleCount - 1) * stepX;
      const lastY = gy + gh * (1 - pts[visibleCount - 1]);
      ctx.beginPath();
      ctx.arc(lastX, lastY, (7 + Math.sin(t * 8) * 2.5) * s, 0, Math.PI * 2);
      ctx.fillStyle = cfg.primaryColor;
      ctx.fill();

      ctx.restore();
      return true;
    }

    // 8. 里程碑时间轴演进卡
    case 'history-timeline-card': {
      const cw = Math.min(w * 0.88, 960 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const raw = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const fallback = ['2023 文生图萌芽', '2024 动效初现', '2025 多模态爆发', '2026 实时工作台'];
      const milestones = (raw.length >= 2 ? raw : fallback).slice(0, 4);
      const prog = easeOutExpo(clamp(loopT / 1.8));

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 24 * s);
      ctx.fillStyle = 'rgba(13, 17, 28, 0.94)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.42);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, x0 + 36 * s, y0 + 28 * s, s, cfg.primaryColor);
      ctx.font = `800 ${Math.round(32 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, x0 + 36 * s, y0 + 72 * s);

      const lineY = y0 + ch * 0.62;
      const lx1 = x0 + 72 * s;
      const lx2 = x0 + cw - 72 * s;

      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 4 * s;
      ctx.beginPath();
      ctx.moveTo(lx1, lineY);
      ctx.lineTo(lx2, lineY);
      ctx.stroke();

      const lg = ctx.createLinearGradient(lx1, 0, lx2, 0);
      lg.addColorStop(0, cfg.primaryColor);
      lg.addColorStop(1, cfg.accentColor);
      ctx.strokeStyle = lg;
      ctx.beginPath();
      ctx.moveTo(lx1, lineY);
      ctx.lineTo(lx1 + (lx2 - lx1) * prog, lineY);
      ctx.stroke();

      milestones.forEach((m, i) => {
        const frac = i / Math.max(1, milestones.length - 1);
        const mx = lx1 + (lx2 - lx1) * frac;
        const active = prog >= frac - 0.05;
        const parts = m.split(' ');
        const year = parts[0] || `0${i + 1}`;
        const desc = parts.slice(1).join(' ') || m;

        ctx.beginPath();
        ctx.arc(mx, lineY, (active ? 12 : 8) * s, 0, Math.PI * 2);
        ctx.fillStyle = active ? cfg.primaryColor : '#1E293B';
        ctx.fill();
        ctx.strokeStyle = active ? '#FFFFFF' : 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2.5 * s;
        ctx.stroke();

        ctx.font = `800 ${Math.round(22 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = active ? cfg.primaryColor : 'rgba(148,163,184,0.6)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(year, mx, lineY - 22 * s);

        ctx.font = `600 ${Math.round(17 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = active ? '#F8FAFC' : 'rgba(148,163,184,0.5)';
        ctx.textBaseline = 'top';
        ctx.fillText(desc, mx, lineY + 22 * s, 190 * s);
      });

      ctx.restore();
      return true;
    }

    // 9. 三步清单逐条打勾卡
    case 'checklist-steps-card': {
      const cw = Math.min(w * 0.82, 840 * s);
      const ch = Math.min(h * 0.66, 440 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const raw = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const steps = (raw.length >= 2 ? raw : [
        '挑选匹配场景的包装卡片',
        '在线替换标题与核心数据',
        '一键导出透明底拖进剪映',
      ]).slice(0, 3);

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(13, 18, 28, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      const pad = 40 * s;
      drawBadgePill(ctx, cfg.badge, x0 + pad, y0 + 30 * s, s, cfg.accentColor);
      ctx.font = `800 ${Math.round(28 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.metric, x0 + cw - pad, y0 + 28 * s);

      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(cfg.headline, x0 + pad, y0 + 76 * s);

      steps.forEach((step, i) => {
        const slideP = easeOutExpo(clamp((loopT - i * 0.45) / 0.5));
        const checkP = easeOutBack(clamp((loopT - (i * 0.45 + 0.35)) / 0.4));
        const ry = y0 + 146 * s + i * 86 * s;

        ctx.save();
        ctx.globalAlpha = slideP;
        ctx.translate((1 - slideP) * -40 * s, 0);

        roundRectPath(ctx, x0 + pad, ry, cw - pad * 2, 68 * s, 16 * s);
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fill();

        // Check circle
        const ccx = x0 + pad + 34 * s;
        const ccy = ry + 34 * s;
        ctx.beginPath();
        ctx.arc(ccx, ccy, 18 * s, 0, Math.PI * 2);
        ctx.fillStyle = checkP > 0.1 ? cfg.primaryColor : 'rgba(255,255,255,0.12)';
        ctx.fill();

        if (checkP > 0.1) {
          ctx.save();
          ctx.translate(ccx, ccy);
          ctx.scale(checkP, checkP);
          ctx.strokeStyle = '#05150C';
          ctx.lineWidth = 4 * s;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-7 * s, 1 * s);
          ctx.lineTo(-2 * s, 6 * s);
          ctx.lineTo(8 * s, -6 * s);
          ctx.stroke();
          ctx.restore();
        }

        ctx.font = `700 ${Math.round(24 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#F8FAFC';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(step, x0 + pad + 68 * s, ccy, cw - pad * 2 - 86 * s);
        ctx.restore();
      });

      ctx.restore();
      return true;
    }

    // 10. 一键三连 / 关注提醒条
    case 'subscribe-cta-bar': {
      const cw = Math.min(w * 0.84, 860 * s);
      const ch = 152 * s;
      const x0 = cx - cw / 2;
      const y0 = h - ch - 60 * s;
      const pop = easeOutBack(clamp(loopT / 0.65));

      ctx.save();
      ctx.translate(cx, y0 + ch / 2);
      ctx.scale(0.86 + 0.14 * pop, 0.86 + 0.14 * pop);
      ctx.translate(-cx, -(y0 + ch / 2));

      roundRectPath(ctx, x0, y0, cw, ch, 28 * s);
      ctx.fillStyle = 'rgba(18, 20, 32, 0.96)';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.35);
      ctx.shadowBlur = 32 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.65);
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      // Animated ringing bell / thumb circle
      const bx = x0 + 68 * s;
      const by = y0 + ch / 2;
      const ringRot = Math.sin(t * 14) * 0.22;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(ringRot);
      ctx.beginPath();
      ctx.arc(0, 0, 38 * s, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(cfg.primaryColor, 0.22);
      ctx.fill();
      ctx.font = `${Math.round(36 * s)}px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🔔', 0, 2 * s);
      ctx.restore();

      // Text
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = `800 ${Math.round(30 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(cfg.headline, x0 + 126 * s, y0 + 34 * s, cw - 330 * s);

      ctx.font = `500 ${Math.round(18 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203, 213, 225, 0.85)';
      ctx.fillText(cfg.subline, x0 + 126 * s, y0 + 82 * s, cw - 330 * s);

      // Right CTA Button with pulse ripple
      const btnW = 164 * s;
      const btnH = 58 * s;
      const btnX = x0 + cw - btnW - 28 * s;
      const btnY = y0 + (ch - btnH) / 2;
      const ripple = (t * 0.9) % 1;

      roundRectPath(ctx, btnX - ripple * 16 * s, btnY - ripple * 10 * s, btnW + ripple * 32 * s, btnH + ripple * 20 * s, 32 * s);
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, (1 - ripple) * 0.7);
      ctx.lineWidth = 2.5 * s;
      ctx.stroke();

      roundRectPath(ctx, btnX, btnY, btnW, btnH, 29 * s);
      const bg = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
      bg.addColorStop(0, cfg.primaryColor);
      bg.addColorStop(1, cfg.accentColor);
      ctx.fillStyle = bg;
      ctx.fill();

      ctx.font = `800 ${Math.round(22 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#0A0C10';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.metric, btnX + btnW / 2, btnY + btnH / 2 + 1 * s);

      // Burst stars
      for (let i = 0; i < 6; i++) {
        const st = (t * 0.7 + i * 0.22) % 1;
        const sx = btnX + btnW / 2 + Math.cos(i * 1.1) * st * 90 * s;
        const sy = btnY - st * 75 * s;
        ctx.globalAlpha = (1 - st) * 0.9;
        ctx.font = `${Math.round(18 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = i % 2 === 0 ? cfg.accentColor : cfg.primaryColor;
        ctx.fillText(i % 2 === 0 ? '★' : '👍', sx, sy);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      return true;
    }

    // 11. 红黑榜 / 避坑警告卡
    case 'warning-alert-card': {
      const cw = Math.min(w * 0.82, 840 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const pop = easeOutBack(clamp(loopT / 0.55));

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(0.88 + 0.12 * pop, 0.88 + 0.12 * pop);
      ctx.translate(-cx, -cy);

      roundRectPath(ctx, x0, y0, cw, ch, 20 * s);
      ctx.fillStyle = 'rgba(20, 14, 12, 0.96)';
      ctx.fill();
      ctx.strokeStyle = cfg.primaryColor;
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      // Animated diagonal caution stripe header
      ctx.save();
      roundRectPath(ctx, x0, y0, cw, 44 * s, 20 * s);
      ctx.clip();
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillRect(x0, y0, cw, 44 * s);
      const offset = (t * 60 * s) % (40 * s);
      ctx.fillStyle = '#111111';
      for (let sx = x0 - 60 * s + offset; sx < x0 + cw + 60 * s; sx += 40 * s) {
        ctx.beginPath();
        ctx.moveTo(sx, y0);
        ctx.lineTo(sx + 20 * s, y0);
        ctx.lineTo(sx + 4 * s, y0 + 44 * s);
        ctx.lineTo(sx - 16 * s, y0 + 44 * s);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Pulsing alert triangle
      const pulse = 0.92 + 0.1 * Math.abs(Math.sin(t * 7));
      ctx.save();
      ctx.translate(x0 + 88 * s, y0 + ch * 0.56);
      ctx.scale(pulse, pulse);
      ctx.beginPath();
      ctx.moveTo(0, -42 * s);
      ctx.lineTo(44 * s, 34 * s);
      ctx.lineTo(-44 * s, 34 * s);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(cfg.accentColor, 0.25);
      ctx.fill();
      ctx.strokeStyle = cfg.accentColor;
      ctx.lineWidth = 4 * s;
      ctx.stroke();
      ctx.font = `900 ${Math.round(44 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', 0, 8 * s);
      ctx.restore();

      // Copy
      const tx = x0 + 160 * s;
      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, tx, y0 + 76 * s, s, cfg.accentColor);
      ctx.font = `900 ${Math.round(38 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, cfg.headline, tx, y0 + 126 * s, cw - 196 * s, 48 * s, 2);

      ctx.font = `600 ${Math.round(20 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = cfg.primaryColor;
      drawWrappedText(ctx, cfg.subline, tx, y0 + 236 * s, cw - 196 * s, 28 * s, 2);

      ctx.restore();
      return true;
    }

    // 12. 地图坐标 / 城市打卡卡
    case 'map-pin-callout': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.64, 430 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(10, 16, 28, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Stylized topographic contours clipped inside
      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.clip();
      const pinX = x0 + cw * 0.28;
      const pinY = cy + 16 * s;
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.ellipse(pinX, pinY, i * 68 * s, i * 44 * s, 0.25, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.16);
        ctx.lineWidth = 1.5 * s;
        ctx.stroke();
      }
      ctx.restore();

      // Pulsing GPS radar ring
      const radarX = x0 + cw * 0.28;
      const radarY = cy + 28 * s;
      const rp = (t * 0.8) % 1;
      ctx.beginPath();
      ctx.arc(radarX, radarY, (16 + rp * 82) * s, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, (1 - rp) * 0.85);
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      // Dropping map pin
      const drop = easeOutBack(clamp(loopT / 0.6));
      const py = radarY - (1 - drop) * 140 * s;
      ctx.beginPath();
      ctx.arc(pinX, py - 30 * s, 26 * s, 0, Math.PI * 2);
      ctx.fillStyle = cfg.accentColor;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(pinX - 18 * s, py - 14 * s);
      ctx.lineTo(pinX + 18 * s, py - 14 * s);
      ctx.lineTo(pinX, py + 12 * s);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pinX, py - 30 * s, 10 * s, 0, Math.PI * 2);
      ctx.fillStyle = '#0A0C10';
      ctx.fill();

      // Right location callout plate
      const infoX = x0 + cw * 0.46;
      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, infoX, y0 + 66 * s, s, cfg.primaryColor);
      ctx.font = `900 ${Math.round(42 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, cfg.headline, infoX, y0 + 124 * s, cw * 0.48, 52 * s, 2);

      ctx.font = `600 ${Math.round(19 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      drawWrappedText(ctx, cfg.subline, infoX, y0 + 244 * s, cw * 0.48, 30 * s, 2);

      ctx.restore();
      return true;
    }

    // 13. 书籍 / 论文摘录引用卡
    case 'citation-excerpt-card': {
      const cw = Math.min(w * 0.82, 840 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const sweep = easeOutExpo(clamp((loopT - 0.3) / 0.9));

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 18 * s);
      ctx.fillStyle = 'rgba(22, 20, 18, 0.96)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 1.8 * s;
      ctx.stroke();

      // Left classic editorial spine bar
      roundRectPath(ctx, x0 + 34 * s, y0 + 36 * s, 6 * s, ch - 72 * s, 3 * s);
      ctx.fillStyle = cfg.primaryColor;
      ctx.fill();

      const tx = x0 + 68 * s;
      drawBadgePill(ctx, cfg.badge, tx, y0 + 36 * s, s, cfg.primaryColor);

      ctx.font = `700 ${Math.round(20 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.accentColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.metric, x0 + cw - 36 * s, y0 + 40 * s);

      ctx.font = `800 ${Math.round(38 * s)}px Georgia, ${FONT_SANS}`;
      ctx.fillStyle = '#F8F5EE';
      ctx.textAlign = 'left';
      const used = drawWrappedText(ctx, cfg.headline, tx, y0 + 96 * s, cw - 110 * s, 52 * s, 2);

      // Animated underline sweep
      roundRectPath(ctx, tx, y0 + 106 * s + used, (cw - 140 * s) * sweep, 4 * s, 2 * s);
      ctx.fillStyle = cfg.primaryColor;
      ctx.fill();

      ctx.font = `500 ${Math.round(20 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = 'rgba(203, 213, 225, 0.85)';
      ctx.fillText(cfg.subline, tx, y0 + ch - 58 * s, cw - 110 * s);

      ctx.restore();
      return true;
    }

    // 14. 浏览器 / 桌面窗口演示卡
    case 'browser-window-card': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.66, 440 * s);
      const rise = easeOutExpo(clamp(loopT / 0.75));
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2 + (1 - rise) * 60 * s;

      ctx.save();
      ctx.globalAlpha = rise;
      roundRectPath(ctx, x0, y0, cw, ch, 22 * s);
      ctx.fillStyle = 'rgba(13, 17, 28, 0.96)';
      ctx.shadowColor = hexToRgba(cfg.primaryColor, 0.28);
      ctx.shadowBlur = 34 * s;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.5);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      // Browser top chrome bar
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(x0 + 2, y0 + 2, cw - 4, 54 * s);
      ['#EF4444', '#FACC15', '#10B981'].forEach((c, idx) => {
        ctx.beginPath();
        ctx.arc(x0 + 28 * s + idx * 22 * s, y0 + 28 * s, 6.5 * s, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });

      // URL pill
      roundRectPath(ctx, x0 + 118 * s, y0 + 12 * s, cw - 236 * s, 32 * s, 10 * s);
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.fill();
      ctx.font = `600 ${Math.round(14 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(203,213,225,0.85)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.subline.split('·')[0]?.trim() || 'https://motiondesk.studio', cx, y0 + 28 * s);

      // Animated loading beam along chrome bottom
      const loadX = x0 + ((t * 360 * s) % (cw - 140 * s));
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillRect(loadX, y0 + 54 * s, 140 * s, 3 * s);

      // Showcase body
      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, y0 + 96 * s, s, cfg.accentColor, 'center');
      ctx.font = `900 ${Math.round(44 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, cfg.headline, cx, y0 + 150 * s, cw - 90 * s, 56 * s, 2);

      // Feature pills at bottom
      const pills = ['60FPS CANVAS', 'GREEN SCREEN', 'ALPHA PNG'];
      pills.forEach((pl, i) => {
        const px = cx + (i - 1) * 195 * s;
        drawBadgePill(ctx, pl, px, y0 + ch - 76 * s, s * 0.9, i === 1 ? cfg.accentColor : cfg.primaryColor, 'center');
      });

      ctx.restore();
      return true;
    }

    // 15. 双人播客连麦字幕卡
    case 'podcast-dual-card': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.64, 420 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const speakerA = Math.floor(t / 2.2) % 2 === 0;

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(14, 15, 28, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      drawBadgePill(ctx, `${cfg.badge} · ${cfg.metric}`, cx, y0 + 26 * s, s, cfg.accentColor, 'center');

      // Dual Speaker Avatars
      const drawAvatar = (ax: number, ay: number, initial: string, active: boolean, col: string) => {
        if (active) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 9);
          ctx.beginPath();
          ctx.arc(ax, ay, (54 + pulse * 14) * s, 0, Math.PI * 2);
          ctx.strokeStyle = hexToRgba(col, 0.65);
          ctx.lineWidth = 3 * s;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(ax, ay, 46 * s, 0, Math.PI * 2);
        ctx.fillStyle = active ? col : 'rgba(255,255,255,0.12)';
        ctx.fill();
        ctx.font = `900 ${Math.round(32 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = active ? '#0A0C10' : '#E2E8F0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(initial, ax, ay + 2 * s);
      };

      const avY = y0 + 132 * s;
      drawAvatar(cx - 135 * s, avY, 'A', speakerA, cfg.primaryColor);
      drawAvatar(cx + 135 * s, avY, 'B', !speakerA, cfg.accentColor);

      // Center mini equalizer between speakers
      for (let i = 0; i < 7; i++) {
        const bh = (12 + Math.abs(Math.sin(t * 7 + i * 0.9)) * 38) * s;
        roundRectPath(ctx, cx - 34 * s + i * 11 * s, avY - bh / 2, 6 * s, bh, 3 * s);
        ctx.fillStyle = speakerA ? cfg.primaryColor : cfg.accentColor;
        ctx.fill();
      }

      // Quote subtitle
      ctx.font = `800 ${Math.round(34 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, cfg.headline, cx, y0 + 224 * s, cw - 88 * s, 46 * s, 2);

      ctx.font = `500 ${Math.round(18 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(148,163,184,0.9)';
      ctx.fillText(cfg.subline, cx, y0 + ch - 48 * s);

      ctx.restore();
      return true;
    }

    // 16. 双环占比 / 进度仪表卡
    case 'donut-progress-card': {
      const cw = Math.min(w * 0.84, 880 * s);
      const ch = Math.min(h * 0.66, 440 * s);
      const x0 = cx - cw / 2;
      const y0 = cy - ch / 2;
      const p = easeOutExpo(clamp(loopT / 1.3));

      const parts = cfg.subline.split('|').map((x) => x.trim()).filter(Boolean);
      const m1 = parts[0]?.match(/(\d+)%/);
      const m2 = parts[1]?.match(/(\d+)%/);
      const pct1 = m1 ? parseInt(m1[1], 10) : 86;
      const pct2 = m2 ? parseInt(m2[1], 10) : 74;
      const lbl1 = (parts[0] || '前 3 秒留存贡献').replace(/\d+%/, '').trim();
      const lbl2 = (parts[1] || '全片完播提升').replace(/\d+%/, '').trim();

      ctx.save();
      roundRectPath(ctx, x0, y0, cw, ch, 26 * s);
      ctx.fillStyle = 'rgba(11, 16, 28, 0.95)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(cfg.primaryColor, 0.45);
      ctx.lineWidth = 2 * s;
      ctx.stroke();

      drawBadgePill(ctx, cfg.badge, cx, y0 + 28 * s, s, cfg.accentColor, 'center');
      ctx.font = `800 ${Math.round(32 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, cx, y0 + 70 * s);

      const drawDonut = (dx: number, dy: number, pct: number, label: string, col: string) => {
        const R = 82 * s;
        ctx.beginPath();
        ctx.arc(dx, dy, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 18 * s;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(dx, dy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (pct / 100) * p);
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineWidth = 18 * s;
        ctx.shadowColor = col;
        ctx.shadowBlur = 18 * s;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.font = `900 ${Math.round(42 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(pct * p)}%`, dx, dy + 2 * s);

        ctx.font = `700 ${Math.round(20 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = 'rgba(203,213,225,0.9)';
        ctx.textBaseline = 'top';
        ctx.fillText(label, dx, dy + R + 22 * s);
      };

      const dy = y0 + ch * 0.56;
      drawDonut(cx - cw * 0.22, dy, pct1, lbl1, cfg.primaryColor);
      drawDonut(cx + cw * 0.22, dy, pct2, lbl2, cfg.accentColor);

      ctx.restore();
      return true;
    }

    // 17. 双语电影感字幕下栏
    case 'cinema-subtitle-bar': {
      const barH = 160 * s;
      const y0 = h - barH - 28 * s;
      const p = easeOutExpo(clamp(loopT / 0.85));

      ctx.save();
      // Subtle top & bottom cinema letterbox strips if original bg
      if (cfg.bgMode === 'original') {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(0, 0, w, 54 * s);
        ctx.fillRect(0, h - 54 * s, w, 54 * s);
      }

      // Subtitle plate
      const plateW = Math.min(w * 0.88, 980 * s);
      roundRectPath(ctx, cx - plateW / 2, y0, plateW, barH, 16 * s);
      ctx.fillStyle = 'rgba(8, 10, 14, 0.84)';
      ctx.fill();

      // Expanding gold accent line
      const lineW = 140 * s * p;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillRect(cx - lineW / 2, y0 + 16 * s, lineW, 3 * s);

      ctx.globalAlpha = p;
      ctx.font = `700 ${Math.round(38 * s)}px ${FONT_SANS}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(cfg.headline, cx, y0 + 38 * s, plateW - 48 * s);

      ctx.font = `600 ${Math.round(16 * s)}px ${FONT_MONO}`;
      ctx.fillStyle = cfg.primaryColor;
      ctx.fillText(cfg.subline, cx, y0 + 96 * s, plateW - 48 * s);

      ctx.restore();
      return true;
    }

    // 18. 3D 知识点盲盒翻转卡
    case 'flip-reveal-card': {
      const cw = Math.min(w * 0.78, 760 * s);
      const ch = Math.min(h * 0.56, 360 * s);
      // 0..1.4s front mystery '?', 1.4..2.2s flip 180deg, 2.2..4.8s back answer
      const flipProgress = clamp((loopT - 1.25) / 0.75);
      const angle = easeOutCubic(flipProgress) * Math.PI;
      const scaleX = Math.cos(angle);
      const showBack = scaleX < 0;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(Math.max(0.04, Math.abs(scaleX)), 1);

      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 28 * s);
      const g = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
      if (!showBack) {
        g.addColorStop(0, 'rgba(28, 22, 46, 0.96)');
        g.addColorStop(1, 'rgba(14, 16, 28, 0.96)');
      } else {
        g.addColorStop(0, 'rgba(18, 26, 40, 0.98)');
        g.addColorStop(1, 'rgba(11, 15, 26, 0.98)');
      }
      ctx.fillStyle = g;
      ctx.shadowColor = hexToRgba(showBack ? cfg.primaryColor : cfg.accentColor, 0.4);
      ctx.shadowBlur = 34 * s;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = showBack ? cfg.primaryColor : cfg.accentColor;
      ctx.lineWidth = 3 * s;
      ctx.stroke();

      if (!showBack) {
        drawBadgePill(ctx, cfg.badge, 0, -ch / 2 + 34 * s, s, cfg.accentColor, 'center');
        ctx.font = `900 ${Math.round(128 * s)}px ${FONT_MONO}`;
        ctx.fillStyle = cfg.accentColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.metric || '?', 0, 8 * s);

        ctx.font = `600 ${Math.round(20 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = 'rgba(203,213,225,0.88)';
        ctx.fillText(cfg.subline, 0, ch / 2 - 48 * s, cw - 60 * s);
      } else {
        drawBadgePill(ctx, 'REVEALED · 答案揭晓', 0, -ch / 2 + 36 * s, s, cfg.primaryColor, 'center');
        ctx.font = `900 ${Math.round(42 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        drawWrappedText(ctx, cfg.headline, 0, -34 * s, cw - 80 * s, 54 * s, 2);

        ctx.font = `600 ${Math.round(19 * s)}px ${FONT_SANS}`;
        ctx.fillStyle = cfg.primaryColor;
        ctx.fillText(cfg.subline, 0, ch / 2 - 58 * s, cw - 80 * s);
      }

      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}
