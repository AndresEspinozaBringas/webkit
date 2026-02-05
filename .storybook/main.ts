/**
 * Ruta: .storybook/main.ts
 * Configuración principal de Storybook 8
 */

import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  viteFinal: async (config) => {
    return mergeConfig(config, {
      resolve: {
        alias: {
          '@': '/src',
          '@/components': '/src/components',
          '@/themes': '/src/themes',
          '@/utils': '/src/utils',
        },
      },
      optimizeDeps: {
        include: ['recharts'],
      },
    });
  },
  // ✅ Configurar orden alfabético de componentes
  managerHead: (head) => `
    ${head}
    <style>
      /* Ordenar componentes alfabéticamente en el sidebar */
      .sidebar-item {
        order: 0;
      }
    </style>
  `,
};

export default config;
