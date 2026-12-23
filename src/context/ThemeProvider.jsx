import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  isDark: false,
  toggleTheme: () => {},
  setThemeMode: () => {},
  prefersReducedMotion: false,
});

const STORAGE_KEY = 'tc-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Storage access blocked
  }
  return 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [transitionPulse, setTransitionPulse] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const onMotionChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onMotionChange);
    return () => mediaQuery.removeEventListener('change', onMotionChange);
  }, []);

  const triggerThemeMorph = useCallback((nextTheme) => {
    setTransitionPulse(true);
    setTheme(nextTheme);
    window.setTimeout(() => setTransitionPulse(false), 550);
  }, []);

  const toggleTheme = useCallback(() => {
    triggerThemeMorph(theme === 'dark' ? 'light' : 'dark');
  }, [theme, triggerThemeMorph]);

  const setThemeMode = useCallback(
    (mode) => {
      if (mode === 'light' || mode === 'dark') {
        triggerThemeMorph(mode);
      }
    },
    [triggerThemeMorph],
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        toggleTheme,
        setThemeMode,
        prefersReducedMotion,
      }}
    >
      {/* Subtle full-screen crossfade veil during Light <-> Dark transformation */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-500 ${
          transitionPulse
            ? theme === 'dark'
              ? 'bg-[#080B14]/35 opacity-100'
              : 'bg-[#F7FAFF]/45 opacity-100'
            : 'opacity-0'
        }`}
      />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
