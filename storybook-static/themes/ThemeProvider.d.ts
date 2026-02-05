import { ThemeProviderProps, ThemeContextValue } from './types';

export declare const ThemeContext: import('../../node_modules/.pnpm/react@18.3.1/node_modules/react').Context<ThemeContextValue | undefined>;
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
export declare function ThemeProvider({ defaultTheme, defaultMode, storageKey, children, }: ThemeProviderProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=ThemeProvider.d.ts.map