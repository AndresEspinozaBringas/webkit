/**
 * Ruta: .storybook/preview.tsx
 * Configuración de preview de Storybook
 * Incluye theme switcher visual para probar componentes con diferentes temas
 */

import React from 'react';
import type { Preview } from '@storybook/react';
import { ThemeProvider } from '../src/themes';
import type { ThemeName, ColorMode } from '../src/themes/types';
import '../src/styles/global.css';

// Inyectar estilos CSS para optimizar el canvas toolbar
const style = document.createElement('style');
style.textContent = `
  /* Optimizar canvas toolbar */
  .sb-toolbar {
    gap: 0.25rem !important;
    padding: 0.5rem !important;
  }
  
  .sb-toolbar button {
    padding: 0.375rem 0.5rem !important;
    min-width: auto !important;
    font-size: 0.75rem !important;
  }
  
  .sb-toolbar svg {
    width: 16px !important;
    height: 16px !important;
  }
  
  /* Reducir espacio del canvas */
  .sb-show-main.sb-main-padded {
    padding: 1rem !important;
  }
`;
if (typeof document !== 'undefined') {
  document.head.appendChild(style);
}

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      disable: true, // Deshabilitamos backgrounds de Storybook porque usamos nuestro theming
    },
    // ✅ Configurar orden alfabético de componentes
    options: {
      storySort: {
        order: [
          'Accordion',
          'Alert',
          'Badge',
          'Button',
          'Card',
          'Checkbox',
          'Flex',
          'Form',
          'Grid',
          'Input',
          'Modal',
          'Popover',
          'RadioGroup',
          'Select',
          'Stack',
          'Switch',
          'Tabs',
          'Toast',
          'Tooltip',
          'Typography',
        ],
      },
    },
    // Optimizar viewport del canvas
    viewport: {
      viewports: {
        responsive: {
          name: 'Responsive',
          styles: {
            width: '100%',
            height: '100%',
          },
          type: 'desktop',
        },
      },
      defaultViewport: 'responsive',
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Tema de la librería',
      defaultValue: 'default',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'default', title: 'Default (Corporativo)' },
          { value: 'fintech', title: 'Fintech' },
          { value: 'healthcare', title: 'Healthcare' },
        ],
        showName: true,
        dynamicTitle: true,
      },
    },
    mode: {
      name: 'Mode',
      description: 'Modo de color',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light Mode' },
          { value: 'dark', icon: 'moon', title: 'Dark Mode' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as ThemeName;
      const mode = context.globals.mode as ColorMode;

      return (
        <ThemeProvider defaultTheme={theme} defaultMode={mode} storageKey={false}>
          <div
            style={{
              backgroundColor: 'var(--color-background)',
              color: 'var(--color-foreground)',
              minHeight: '100vh',
              padding: '2rem',
              transition: 'background-color 0.3s, color 0.3s',
            }}
          >
            <Story />
          </div>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
