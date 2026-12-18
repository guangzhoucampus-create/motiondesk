import React from 'react';
import { Search, Sun, Moon, Layers, Sparkles, FileText, Bookmark, Film } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  vaultCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenSearch,
  vaultCount,
}) => {
  const navItems = [
    { href: '#vfx-studio', label: '爆款特效工坊', icon: Film, highlight: true },
    { href: '#atlas', label: '三库图鉴', icon: Layers },
    { href: '#mix-studio', label: '混搭台', icon: Sparkles },
    { href: '#script-matcher', label: '口播配卡', icon: FileText },
    { href: '#my-vault', label: '指纹库', icon: Bookmark, badge: vaultCount },
  ];

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-xl border-b"
      style={{
        backgroundColor: theme === 'dark' ? 'rgba(10,12,16,0.85)' : 'rgba(246,244,239,0.88)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="focus:outline-none">
          <Logo size={34} />
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors hover:opacity-100"
                style={{
                  color: item.highlight ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  backgroundColor: item.highlight ? 'var(--accent-gold-soft)' : 'transparent',
                }}
              >
                <Icon className="w-3.5 h-3.5" style={{ color: item.highlight ? 'var(--accent-gold)' : 'var(--accent-cyan)' }} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className="text-[10px] font-mono-code px-1.5 py-0.2 rounded-full font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            title="全局搜索 (⌘K / /)"
          >
            <Search className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
            <span className="hidden sm:inline">搜索 132+ 包装卡片与图鉴</span>
            <kbd
              className="hidden sm:inline-block font-mono-code text-[10px] px-1.5 py-0.5 rounded border"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-muted)',
              }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
            aria-label="切换深浅主题"
            title="切换深色/浅色剪辑室主题"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" style={{ color: 'var(--accent-gold)' }} />
            ) : (
              <Moon className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
