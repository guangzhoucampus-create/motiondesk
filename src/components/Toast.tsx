import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[60] animate-bounce">
      <div
        className="px-4 py-2.5 rounded-xl border shadow-2xl flex items-center gap-2 text-xs font-semibold backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--accent-gold)',
          color: 'var(--text-primary)',
        }}
      >
        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-gold)' }} />
        <span>{message}</span>
      </div>
    </div>
  );
};
