import { useEffect, useState } from 'react';
import { useSite } from '@/site/context';

export type SiteTheme = 'pixel' | 'apple' | 'dark' | 'warm';

const STORAGE_KEY = 'moclab.theme.v2';
const EVENT_NAME = 'moclab-theme-change';
const VALID = new Set<SiteTheme>(['pixel', 'apple', 'dark', 'warm']);

const LABELS = {
  zh: [
    { id: 'pixel', label: '微像素' },
    { id: 'apple', label: '苹果白' },
    { id: 'dark', label: '深空灰' },
    { id: 'warm', label: '暖雾纸' },
  ],
  en: [
    { id: 'pixel', label: 'Pixel' },
    { id: 'apple', label: 'Apple' },
    { id: 'dark', label: 'Dark' },
    { id: 'warm', label: 'Paper' },
  ],
} as const;

function readCurrent(): SiteTheme {
  if (typeof document === 'undefined') return 'pixel';
  const current = document.documentElement.dataset.style as SiteTheme | undefined;
  return current && VALID.has(current) ? current : 'pixel';
}

function applyTheme(style: SiteTheme) {
  const root = document.documentElement;
  const dark = style === 'dark';
  root.dataset.style = style;
  root.classList.toggle('dark', dark);
  root.classList.toggle('light', !dark);
}

/**
 * Shared 4-theme pill switcher synced with MocLab (default: pixel / 微像素).
 * Renders identically on server and client; syncs active state post-mount.
 */
export function ThemeToggle({ fullWidth = false }: { fullWidth?: boolean }) {
  const { locale, t } = useSite();
  const [style, setStyle] = useState<SiteTheme>('pixel');
  const items = LABELS[locale];

  useEffect(() => {
    setStyle(readCurrent());
    const onSync = () => setStyle(readCurrent());
    window.addEventListener(EVENT_NAME, onSync);
    return () => window.removeEventListener(EVENT_NAME, onSync);
  }, []);

  const choose = (next: SiteTheme) => {
    applyTheme(next);
    setStyle(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable: applies to current page view only.
    }
    window.dispatchEvent(new Event(EVENT_NAME));
  };

  return (
    <div
      className={fullWidth ? 'theme-switcher in-drawer js-only' : 'theme-switcher js-only'}
      role="group"
      aria-label={t.ui.theme.label}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="tbtn"
          aria-pressed={style === item.id}
          onClick={() => choose(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
