import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  isValidTheme,
  themes,
} from "../themes";

const readStoredTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && isValidTheme(stored)) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_THEME;
};

const applyTheme = (themeId) => {
  document.documentElement.setAttribute("data-theme", themeId);
  const meta = document.querySelector('meta[name="theme-color"]');
  const theme = themes.find((item) => item.id === themeId);
  if (meta && theme) {
    meta.setAttribute("content", theme.themeColor);
  }
};

const useTheme = () => {
  const [theme, setThemeState] = useState(readStoredTheme);

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    if (!isValidTheme(nextTheme)) return;
    setThemeState(nextTheme);
  }, []);

  return { theme, setTheme, themes };
};

export default useTheme;
