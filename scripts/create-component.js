/**
 * Ruta: scripts/create-component.js
 * CLI para generar nuevos componentes con toda su estructura
 * 
 * Uso:
 * pnpm create:comp Button
 * pnpm create:comp Input --dir forms
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Obtener argumentos de línea de comandos
const args = process.argv.slice(2);
const componentName = args[0];
const dirFlag = args.indexOf('--dir');
const customDir = dirFlag !== -1 ? args[dirFlag + 1] : null;

if (!componentName) {
  console.error('❌ Error: Debes proporcionar un nombre de componente');
  console.log('\nUso:');
  console.log('  pnpm create:comp <ComponentName>');
  console.log('  pnpm create:comp <ComponentName> --dir <subdirectory>');
  console.log('\nEjemplos:');
  console.log('  pnpm create:comp Button');
  console.log('  pnpm create:comp Input --dir forms');
  process.exit(1);
}

// Validar que el nombre comience con mayúscula
if (!/^[A-Z]/.test(componentName)) {
  console.error('❌ Error: El nombre del componente debe comenzar con mayúscula');
  process.exit(1);
}

// Determinar la ruta del componente
const basePath = join(__dirname, '..', 'src', 'components');
const componentPath = customDir
  ? join(basePath, customDir, componentName)
  : join(basePath, componentName);

// Verificar si el componente ya existe
if (existsSync(componentPath)) {
  console.error(`❌ Error: El componente ${componentName} ya existe en ${componentPath}`);
  process.exit(1);
}

// Crear directorio del componente
mkdirSync(componentPath, { recursive: true });

// Leer template
const templatePath = join(__dirname, '..', 'templates', 'Component.template.tsx');
const template = readFileSync(templatePath, 'utf-8');

// Reemplazar placeholders
const componentCode = template
  .replace(/{{ComponentName}}/g, componentName)
  .replace(/{{componentName}}/g, componentName.toLowerCase());

// Crear archivos
const files = [
  {
    name: `${componentName}.tsx`,
    content: componentCode,
  },
  {
    name: `${componentName}.module.css`,
    content: `/**
 * Estilos para ${componentName}
 */

.${componentName.toLowerCase()} {
  /* Base styles */
  font-family: var(--font-family-sans);
}

.${componentName.toLowerCase()}__element {
  /* Element styles */
}

/* Variants */
.${componentName.toLowerCase()}--primary {
  color: var(--color-primary-500);
}

.${componentName.toLowerCase()}--secondary {
  color: var(--color-secondary-500);
}

/* States */
.${componentName.toLowerCase()}--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
`,
  },
  {
    name: `${componentName}.test.tsx`,
    content: `import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ${componentName} } from './${componentName}';

describe('${componentName}', () => {
  it('renders without crashing', () => {
    render(<${componentName}>Test</${componentName}>);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  // TODO: Agregar más tests
});
`,
  },
  {
    name: `${componentName}.stories.tsx`,
    content: `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentName} } from './${componentName}';

const meta = {
  title: 'Components/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ${componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: '${componentName} Example',
  },
};

// TODO: Agregar más variantes
`,
  },
  {
    name: 'index.ts',
    content: `export { ${componentName} } from './${componentName}';\nexport type { ${componentName}Props } from './${componentName}';\n`,
  },
];

// Escribir archivos
files.forEach((file) => {
  const filePath = join(componentPath, file.name);
  writeFileSync(filePath, file.content);
  console.log(`✅ Creado: ${file.name}`);
});

// Instrucciones finales
console.log(`\n✨ Componente ${componentName} creado exitosamente en:`);
console.log(`   ${componentPath}\n`);
console.log('📝 Próximos pasos:');
console.log(`   1. Edita ${componentName}.tsx para implementar la lógica`);
console.log(`   2. Agrega estilos en ${componentName}.module.css`);
console.log(`   3. Escribe tests en ${componentName}.test.tsx`);
console.log(`   4. Crea variantes en ${componentName}.stories.tsx`);
console.log(`   5. Exporta el componente en src/index.ts\n`);
console.log('🚀 Para ver en Storybook: pnpm dev');
