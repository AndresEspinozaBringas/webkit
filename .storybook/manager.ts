/**
 * Ruta: .storybook/manager.ts
 * Customización de la interfaz de Storybook
 */

import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

const theme = create({
  base: 'light',
  brandTitle: '@oopart.cl/ui-componentes',
  brandUrl: 'https://github.com/oopart-cl/ui-kit',
  brandTarget: '_blank',
  
  colorPrimary: '#2563eb',
  colorSecondary: '#64748b',
  
  // UI
  appBg: '#ffffff',
  appContentBg: '#f8fafc',
  appBorderColor: '#e2e8f0',
  appBorderRadius: 4,
  
  // Typography
  fontBase: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontCode: 'monospace',
  
  // Text colors
  textColor: '#0f172a',
  textInverseColor: '#ffffff',
  
  // Toolbar default and active colors
  barTextColor: '#64748b',
  barSelectedColor: '#2563eb',
  barBg: '#ffffff',
  
  // Form colors
  inputBg: '#ffffff',
  inputBorder: '#e2e8f0',
  inputTextColor: '#0f172a',
  inputBorderRadius: 4,
});

addons.setConfig({
  theme,
});

// Suprimir warnings de act() en Storybook (normales con hooks)
// Estos warnings aparecen porque Storybook no es un entorno de testing real
if (typeof window !== 'undefined' && typeof console !== 'undefined') {
  const originalWarn = console.warn;
  const originalError = console.error;
  
  const shouldSuppress = (message: string) => {
    return (
      message.includes('The current testing environment is not configured to support act') ||
      message.includes('Warning: An update to') && message.includes('inside a test was not wrapped in act')
    );
  };
  
  console.warn = (...args: any[]) => {
    const message = String(args[0] || '');
    if (!shouldSuppress(message)) {
      originalWarn.call(console, ...args);
    }
  };
  
  console.error = (...args: any[]) => {
    const message = String(args[0] || '');
    if (!shouldSuppress(message)) {
      originalError.call(console, ...args);
    }
  };
}
