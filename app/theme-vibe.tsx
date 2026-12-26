"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const THEMES = [
  {
    id: "dark-bento",
    label: "Dark Bento",
    description: "Obsidian bento grid",
  },
  {
    id: "swiss-minimal",
    label: "Swiss Minimal",
    description: "Off-white, hairline borders",
  },
  {
    id: "neo-brutal",
    label: "Neo Brutal",
    description: "Hard shadows, cobalt CTA",
  },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

const STORAGE_KEY = "cms-theme";
export const DEFAULT_THEME: ThemeId = "dark-bento";

type ThemeVibeContextValue = {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
};

const ThemeVibeContext = createContext<ThemeVibeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
});

export function ThemeVibeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const next: ThemeId =
      stored && THEMES.some((t) => t.id === stored)
        ? (stored as ThemeId)
        : DEFAULT_THEME;
    // Apply DOM attribute synchronously alongside the state update so a
    // saved theme never flashes as the default on reload.
    document.body.dataset.theme = next;
    setThemeState(next);
  }, []);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode) — theme still applies for the session
    }
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return (
    <ThemeVibeContext.Provider value={value}>
      {children}
    </ThemeVibeContext.Provider>
  );
}

export function useThemeVibe() {
  return useContext(ThemeVibeContext);
}
