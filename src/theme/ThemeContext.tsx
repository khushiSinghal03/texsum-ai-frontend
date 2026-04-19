// src/theme/ThemeContext.tsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import type { ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_KEY = 'textflow-theme';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');

  // 1. INITIALIZE FROM localStorage / system AND SYNC <html> CLASS ONCE
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const stored = localStorage.getItem(THEME_KEY) as Theme | null;

    let initial: Theme;

    if (stored === 'light' || stored === 'dark') {
      initial = stored;
    } else {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)',
      ).matches;
      initial = prefersDark ? 'dark' : 'light';
    }

    setTheme(initial);

    if (initial === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  // 2. EXPLICIT TOGGLE – ALWAYS add/remove .dark
  const toggleTheme = useCallback(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;

    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';

      if (next === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark'); // <- ensure dark is completely removed
      }

      localStorage.setItem(THEME_KEY, next);
      return next;
    });
  }, []);

  // 3. SAFETY SYNC: if theme changes for any other reason, sync class list
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};