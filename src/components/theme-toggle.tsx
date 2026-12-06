'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { btnGhost } from './ui/styles';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={btnGhost}
    >
      {mounted ? (dark ? 'Light' : 'Dark') : 'Theme'}
    </button>
  );
}