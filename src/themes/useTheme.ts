import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';
import type { ThemeContextValue } from './types';

/**
 * Hook para acceder al contexto de theming
 *
 * @throws Error si se usa fuera de ThemeProvider
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { theme, mode, setTheme, toggleMode } = useTheme();
 *
 *   return (
 *     <div>
 *       <p>Tema actual: {theme}</p>
 *       <p>Modo: {mode}</p>
 *       <button onClick={() => setTheme('fintech')}>Cambiar a Fintech</button>
 *       <button onClick={toggleMode}>Toggle Dark Mode</button>
 *     </div>
 *   );
 * }
 * ```
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
