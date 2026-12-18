import React from 'react';

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 34, showText = true, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#0A0C10" />
        <rect x="2" y="2" width="60" height="60" rx="12" stroke="#E6B86A" strokeOpacity="0.45" strokeWidth="1.8" />
        <path d="M12 17H52M12 47H52" stroke="#38BDF8" strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="3 3" />
        <path
          d="M15 44V20L27 32L39 20V44"
          stroke="#E6B86A"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M44 25L53 32L44 39V25Z" fill="#38BDF8" />
        <rect x="24" y="29" width="6" height="6" rx="1" transform="rotate(45 27 32)" fill="#E6B86A" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className="text-[15px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              MotionDesk
            </span>
            <span
              className="text-[10px] font-mono-code px-1.5 py-0.5 rounded border"
              style={{
                color: 'var(--accent-gold)',
                borderColor: 'color-mix(in srgb, var(--accent-gold) 35%, transparent)',
                backgroundColor: 'var(--accent-gold-soft)',
              }}
            >
              动效工作台
            </span>
          </div>
          <span className="text-[10px] font-mono-code tracking-widest mt-0.5" style={{ color: 'var(--text-muted)' }}>
            VISUAL PACKAGING ATLAS
          </span>
        </div>
      )}
    </div>
  );
};
