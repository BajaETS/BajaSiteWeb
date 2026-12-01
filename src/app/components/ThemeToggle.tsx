'use client';

import { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Change website theme"
      title="Change theme"
      className="flex items-center justify-center w-9 h-9 rounded-full border border-current/20 hover:text-brand-orange transition-all"
    >
      {!mounted ? (
        <span className="w-5 h-5" />
      ) : theme === 'dark' ? (
        <span className="text-xl">☀️</span>
      ) : (
        <span className="text-xl">🌙</span>
      )}
    </button>
  );
}