import { createContext, useEffect, useState } from 'react';
import type {
  ThemeName,
  ColorMode,
  ThemeProviderProps,
  ThemeContextValue,
} from './types';

// Importar todos los tokens CSS
import './tokens/base.css';
import './tokens/default.css';
import './tokens/fintech.css';
import './tokens/healthcare.css';
import './tokens/dark-mode.css';

const STORAGE_THEME_KEY = 'ui-kit-theme';
const STORAGE_MODE_KEY = 'ui-kit-mode';

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);

/**
 * ThemeProvider - Componente principal para gestionar temas
 *
 * @example
 * ```tsx
 * <ThemeProvider defaultTheme="fintech" defaultMode="dark">
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  defaultTheme = 'default',
  defaultMode = 'light',
  storageKey = STORAGE_THEME_KEY,
  children,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (storageKey && typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey);
      if (stored && isValidTheme(stored)) {
        return stored as ThemeName;
      }
    }
    return defaultTheme;
  });

  const [mode, setModeState] = useState<ColorMode>(() => {
    if (storageKey && typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_MODE_KEY);
      if (stored && (stored === 'light' || stored === 'dark')) {
        return stored as ColorMode;
      }
    }
    return defaultMode;
  });

  // Aplicar tema y modo al DOM
  useEffect(() => {
    const root = window.document.documentElement;

    // Limpiar clases previas
    root.removeAttribute('data-theme');
    root.removeAttribute('data-mode');

    // Aplicar nuevas clases
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-mode', mode);

    // Guardar en localStorage si está habilitado
    if (storageKey) {
      localStorage.setItem(storageKey, theme);
      localStorage.setItem(STORAGE_MODE_KEY, mode);
    }
  }, [theme, mode, storageKey]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
  };

  const setMode = (newMode: ColorMode) => {
    setModeState(newMode);
  };

  const toggleMode = () => {
    setModeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const value: ThemeContextValue = {
    theme,
    mode,
    setTheme,
    setMode,
    toggleMode,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// Helper para validar temas
function isValidTheme(theme: string): boolean {
  return ['default', 'fintech', 'healthcare'].includes(theme);
}
