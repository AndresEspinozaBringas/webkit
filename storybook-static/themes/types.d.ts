/**
 * TypeScript types para el sistema de theming
 */
export type ThemeName = 'default' | 'fintech' | 'healthcare';
export type ColorMode = 'light' | 'dark';
export interface ThemeConfig {
    /**
     * Nombre del tema activo
     * @default 'default'
     */
    theme: ThemeName;
    /**
     * Modo de color (claro/oscuro)
     * @default 'light'
     */
    mode: ColorMode;
}
export interface ThemeContextValue extends ThemeConfig {
    /**
     * Cambia el tema activo
     */
    setTheme: (theme: ThemeName) => void;
    /**
     * Cambia el modo de color
     */
    setMode: (mode: ColorMode) => void;
    /**
     * Alterna entre modo claro y oscuro
     */
    toggleMode: () => void;
}
export interface ThemeProviderProps {
    /**
     * Tema inicial
     * @default 'default'
     */
    defaultTheme?: ThemeName;
    /**
     * Modo de color inicial
     * @default 'light'
     */
    defaultMode?: ColorMode;
    /**
     * Si debe guardar la preferencia en localStorage
     * @default true
     */
    storageKey?: string | false;
    /**
     * Elementos hijos
     */
    children: React.ReactNode;
}
//# sourceMappingURL=types.d.ts.map