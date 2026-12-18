import React from 'react';
import { motion } from 'framer-motion';
import { EasingPreset } from '../types';

interface BezierCurveVisualizerProps {
  easing: EasingPreset;
  duration: number;
  replayKey?: number;
}

export const BezierCurveVisualizer: React.FC<BezierCurveVisualizerProps> = ({
  easing,
  duration,
  replayKey = 0,
}) => {
  const [x1, y1, x2, y2] = easing.bezier;
  const pad = 22;
  const size = 120;

  const toX = (v: number) => pad + v * size;
  const toY = (v: number) => pad + (1 - v) * size;

  const p0x = toX(0);
  const p0y = toY(0);
  const p1x = toX(x1);
  const p1y = toY(y1);
  const p2x = toX(x2);
  const p2y = toY(y2);
  const p3x = toX(1);
  const p3y = toY(1);

  const pathD = `M ${p0x} ${p0y} C ${p1x} ${p1y}, ${p2x} ${p2y}, ${p3x} ${p3y}`;

  return (
    <div
      className="rounded-xl p-3 border flex items-center gap-4"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <svg width="164" height="164" viewBox="0 0 164 164" className="shrink-0 overflow-visible">
        {/* Grid */}
        <rect
          x={pad}
          y={pad}
          width={size}
          height={size}
          rx="4"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        {[0.25, 0.5, 0.75].map((t) => (
          <g key={t}>
            <line
              x1={toX(t)}
              y1={pad}
              x2={toX(t)}
              y2={pad + size}
              stroke="var(--border-subtle)"
              strokeDasharray="2 3"
            />
            <line
              x1={pad}
              y1={toY(t)}
              x2={pad + size}
              y2={toY(t)}
              stroke="var(--border-subtle)"
              strokeDasharray="2 3"
            />
          </g>
        ))}

        {/* Linear reference */}
        <line
          x1={p0x}
          y1={p0y}
          x2={p3x}
          y2={p3y}
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Handles */}
        <line x1={p0x} y1={p0y} x2={p1x} y2={p1y} stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1={p3x} y1={p3y} x2={p2x} y2={p2y} stroke="#E6B86A" strokeOpacity="0.65" strokeWidth="1.2" />

        {/* Curve */}
        <path d={pathD} fill="none" stroke="#E6B86A" strokeWidth="2.6" strokeLinecap="round" />

        {/* Control points */}
        <circle cx={p1x} cy={p1y} r="4.5" fill="#38BDF8" stroke="#0A0C10" strokeWidth="1.5" />
        <circle cx={p2x} cy={p2y} r="4.5" fill="#E6B86A" stroke="#0A0C10" strokeWidth="1.5" />
        <circle cx={p0x} cy={p0y} r="3" fill="var(--text-muted)" />
        <circle cx={p3x} cy={p3y} r="3" fill="var(--text-muted)" />
      </svg>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
            {easing.nameZh} · {easing.nameEn}
          </span>
          <span className="text-[11px] font-mono-code" style={{ color: 'var(--accent-gold)' }}>
            {duration.toFixed(2)}s
          </span>
        </div>
        <div
          className="text-[11px] font-mono-code px-2 py-1 rounded truncate"
          style={{ backgroundColor: 'var(--bg-card)', color: 'var(--accent-cyan)' }}
        >
          {easing.css}
        </div>
        <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {easing.description}
        </p>

        {/* Live motion track preview */}
        <div className="pt-1">
          <div className="text-[10px] font-mono-code mb-1" style={{ color: 'var(--text-muted)' }}>
            LIVE TIMING TRACK
          </div>
          <div
            className="h-2.5 rounded-full relative overflow-hidden"
            style={{ backgroundColor: 'var(--bg-card)' }}
          >
            <motion.div
              key={`${easing.id}-${duration}-${replayKey}`}
              initial={{ left: '4%' }}
              animate={{ left: '88%' }}
              transition={{
                duration,
                ease: easing.bezier,
                repeat: Infinity,
                repeatType: 'reverse',
                repeatDelay: 0.45,
              }}
              className="w-3 h-3 rounded-full absolute top-1/2 -translate-y-1/2 shadow"
              style={{ backgroundColor: '#E6B86A', boxShadow: '0 0 10px rgba(230,184,106,0.75)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
