import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

/**
 * The colour theme. The root layout's inline script resolves it before first paint (the saved choice,
 * else the system preference) and sets the class; this starts from that class,
 * follows the system while there is no saved choice, and only saves a choice
 * when the visitor uses the toggle.
 */
export function useTheme() {
  // null when the page is rendered ahead of time, where there is no <html>
  // class to read. Nothing renders `theme`, so the browser can start from the
  // real value without a hydration mismatch.
  const [theme, setTheme] = useState<Theme | null>(() =>
    typeof document === 'undefined'
      ? null
      : document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light',
  );

  useEffect(() => {
    if (theme) document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Without a saved choice, follow the system when it changes (e.g. automatic
  // day/night switching).
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      let choice: string | null = null;
      try {
        choice = localStorage.getItem('theme-choice');
      } catch {
        // private mode: treat as no choice
      }
      if (!choice) setTheme(e.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-transitioning');
    // read from the page rather than state, which is null for a moment on load
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    // only an explicit toggle is remembered; otherwise the system decides
    try {
      localStorage.setItem('theme-choice', next);
    } catch {
      // private mode: the choice just lasts for this visit
    }
    setTheme(next);
    setTimeout(
      () => document.documentElement.classList.remove('theme-transitioning'),
      500,
    );
  };

  return { theme, toggleTheme };
}
