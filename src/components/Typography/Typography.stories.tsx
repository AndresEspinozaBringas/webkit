import type { Meta, StoryObj } from '@storybook/react';
import { Heading, Text, Label } from './Typography';

/* ============================================
   Heading Stories
   ============================================ */

const headingMeta = {
  title: 'Components/Typography/Heading',
  component: Heading,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
    },
    weight: {
      control: 'select',
      options: ['normal', 'medium', 'semibold', 'bold'],
    },
    color: {
      control: 'select',
      options: ['default', 'muted', 'primary', 'secondary'],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
  },
} satisfies Meta<typeof Heading>;

export default headingMeta;
type HeadingStory = StoryObj<typeof headingMeta>;

/** Todos los niveles de heading */
export const AllLevels: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Heading level={4}>Heading 4</Heading>
      <Heading level={5}>Heading 5</Heading>
      <Heading level={6}>Heading 6</Heading>
    </div>
  ),
};

/** Tamaños visuales */
export const Sizes: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Heading level={2} size="3xl">Size 3xl</Heading>
      <Heading level={2} size="2xl">Size 2xl</Heading>
      <Heading level={2} size="xl">Size xl</Heading>
      <Heading level={2} size="lg">Size lg</Heading>
      <Heading level={2} size="md">Size md</Heading>
      <Heading level={2} size="sm">Size sm</Heading>
      <Heading level={2} size="xs">Size xs</Heading>
    </div>
  ),
};

/** Pesos de fuente */
export const Weights: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Heading level={2} weight="normal">Normal weight</Heading>
      <Heading level={2} weight="medium">Medium weight</Heading>
      <Heading level={2} weight="semibold">Semibold weight</Heading>
      <Heading level={2} weight="bold">Bold weight</Heading>
    </div>
  ),
};

/** Colores */
export const Colors: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Heading level={2} color="default">Default color</Heading>
      <Heading level={2} color="muted">Muted color</Heading>
      <Heading level={2} color="primary">Primary color</Heading>
      <Heading level={2} color="secondary">Secondary color</Heading>
    </div>
  ),
};

/** Alineaciones */
export const Alignments: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '400px' }}>
      <Heading level={3} align="left">Left aligned</Heading>
      <Heading level={3} align="center">Center aligned</Heading>
      <Heading level={3} align="right">Right aligned</Heading>
    </div>
  ),
};

/** Playground */
export const HeadingPlayground: HeadingStory = {
  args: {
    level: 1,
    children: 'Heading Text',
    weight: 'bold',
    color: 'default',
    align: 'left',
  },
};

/* ============================================
   Text Stories
   ============================================ */

export const TextSizes: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Text size="xl">Text xl - Extra large text</Text>
      <Text size="lg">Text lg - Large text</Text>
      <Text size="base">Text base - Base text (default)</Text>
      <Text size="sm">Text sm - Small text</Text>
      <Text size="xs">Text xs - Extra small text</Text>
    </div>
  ),
};

export const TextWeights: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Text weight="normal">Normal weight text</Text>
      <Text weight="medium">Medium weight text</Text>
      <Text weight="semibold">Semibold weight text</Text>
      <Text weight="bold">Bold weight text</Text>
    </div>
  ),
};

export const TextColors: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Text color="default">Default color text</Text>
      <Text color="muted">Muted color text</Text>
      <Text color="primary">Primary color text</Text>
      <Text color="secondary">Secondary color text</Text>
    </div>
  ),
};

export const TextAsElements: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Text as="p">Rendered as paragraph (default)</Text>
      <Text as="span">Rendered as span</Text>
      <Text as="div">Rendered as div</Text>
    </div>
  ),
};

/* ============================================
   Label Stories
   ============================================ */

export const LabelDefault: HeadingStory = {
  render: () => <Label>Field Label</Label>,
};

export const LabelRequired: HeadingStory = {
  render: () => <Label required>Required Field</Label>,
};

export const LabelWithInput: HeadingStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      <Label htmlFor="demo-input" required>Email Address</Label>
      <input
        id="demo-input"
        type="email"
        placeholder="you@example.com"
        style={{
          padding: '0.5rem',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
        }}
      />
    </div>
  ),
};

/* ============================================
   Combined Examples
   ============================================ */

export const TypographyShowcase: HeadingStory = {
  render: () => (
    <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <Heading level={1}>Welcome to Our Platform</Heading>
        <Text color="muted" size="lg">
          Build beautiful interfaces with our component library.
        </Text>
      </div>
      
      <div>
        <Heading level={2} size="xl">Features</Heading>
        <Text>
          Our typography system provides consistent text styling across your application.
          Use semantic heading levels for accessibility while customizing visual appearance.
        </Text>
      </div>
      
      <div>
        <Heading level={3}>Getting Started</Heading>
        <Text size="sm" color="muted">
          Import the components and start building your UI.
        </Text>
      </div>
      
      <div>
        <Label required>Your Name</Label>
        <input
          type="text"
          placeholder="Enter your name"
          style={{
            marginTop: '0.25rem',
            padding: '0.5rem',
            width: '100%',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
          }}
        />
      </div>
    </div>
  ),
};


/* ============================================
   Typography System Stories
   ============================================ */

/** Tipografía por Tema - Muestra cómo cambia la fuente según el tema */
export const TypographyByTheme: HeadingStory = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', maxWidth: '1200px' }}>
      <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
        <Heading level={2} size="lg">Default Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Fuente: Inter | Color: Azul #2563eb
        </Text>
        <div style={{ fontFamily: 'Inter, sans-serif', padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>0123456789</p>
        </div>
        <Text size="sm" style={{ marginTop: '1rem' }}>
          Profesional, limpio y corporativo. Ideal para aplicaciones empresariales.
        </Text>
      </div>

      <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
        <Heading level={2} size="lg">Fintech Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Fuente: Roboto | Color: Verde #10b981
        </Text>
        <div style={{ fontFamily: 'Roboto, sans-serif', padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>0123456789</p>
        </div>
        <Text size="sm" style={{ marginTop: '1rem' }}>
          Moderno y dinámico. Perfecto para aplicaciones financieras.
        </Text>
      </div>

      <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)' }}>
        <Heading level={2} size="lg">Healthcare Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Fuente: Open Sans | Color: Morado #8b5cf6
        </Text>
        <div style={{ fontFamily: 'Open Sans, sans-serif', padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{ margin: '0.5rem 0', fontSize: '14px' }}>0123456789</p>
        </div>
        <Text size="sm" style={{ marginTop: '1rem' }}>
          Cálido y accesible. Ideal para aplicaciones médicas.
        </Text>
      </div>
    </div>
  ),
};

/** Escala Tipográfica - Muestra todos los tamaños disponibles */
export const TypographyScale: HeadingStory = {
  render: () => (
    <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={2}>Escala Tipográfica</Heading>
      <Text color="muted">
        Sistema de escala modular basado en 16px (1rem). Cada nivel tiene una relación proporcional.
      </Text>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-xs)', margin: '0' }}>
            Extra Small (12px) - var(--font-size-xs)
          </p>
          <Text size="xs" color="muted">Usado en: labels pequeños, hints, captions</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-sm)', margin: '0' }}>
            Small (14px) - var(--font-size-sm)
          </p>
          <Text size="sm" color="muted">Usado en: helper text, labels, pequeños elementos</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-base)', margin: '0' }}>
            Base (16px) - var(--font-size-base)
          </p>
          <Text size="sm" color="muted">Usado en: body text, inputs, contenido principal</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-lg)', margin: '0' }}>
            Large (18px) - var(--font-size-lg)
          </p>
          <Text size="sm" color="muted">Usado en: subtítulos, labels grandes</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-xl)', margin: '0' }}>
            Extra Large (20px) - var(--font-size-xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos pequeños</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-2xl)', margin: '0' }}>
            2XL (24px) - var(--font-size-2xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos medianos</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-3xl)', margin: '0' }}>
            3XL (30px) - var(--font-size-3xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos grandes</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-4xl)', margin: '0' }}>
            4XL (36px) - var(--font-size-4xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos muy grandes</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-5xl)', margin: '0' }}>
            5XL (48px) - var(--font-size-5xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos hero</Text>
        </div>
      </div>
    </div>
  ),
};

/** Pesos de Fuente - Muestra todos los pesos disponibles */
export const FontWeights: HeadingStory = {
  render: () => (
    <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={2}>Pesos de Fuente</Heading>
      <Text color="muted">
        Sistema de pesos de fuente consistente. Cada peso tiene un propósito específico.
      </Text>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontWeight: 'var(--font-weight-normal)', margin: '0', fontSize: '18px' }}>
            Normal (400) - var(--font-weight-normal)
          </p>
          <Text size="sm" color="muted">Usado en: body text, párrafos, contenido principal</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontWeight: 'var(--font-weight-medium)', margin: '0', fontSize: '18px' }}>
            Medium (500) - var(--font-weight-medium)
          </p>
          <Text size="sm" color="muted">Usado en: labels, botones, énfasis moderado</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontWeight: 'var(--font-weight-semibold)', margin: '0', fontSize: '18px' }}>
            Semibold (600) - var(--font-weight-semibold)
          </p>
          <Text size="sm" color="muted">Usado en: subtítulos, énfasis fuerte</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontWeight: 'var(--font-weight-bold)', margin: '0', fontSize: '18px' }}>
            Bold (700) - var(--font-weight-bold)
          </p>
          <Text size="sm" color="muted">Usado en: títulos, headings, énfasis máximo</Text>
        </div>
      </div>
    </div>
  ),
};

/** Alturas de Línea - Muestra los line-heights disponibles */
export const LineHeights: HeadingStory = {
  render: () => (
    <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={2}>Alturas de Línea</Heading>
      <Text color="muted">
        Sistema de alturas de línea para mejorar legibilidad. Cada altura tiene un propósito.
      </Text>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ lineHeight: 'var(--line-height-tight)', margin: '0' }}>
            Tight (1.25) - var(--line-height-tight)<br />
            Usado en títulos y headings para un aspecto más compacto y fuerte.
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>Recomendado para: Headings, títulos</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ lineHeight: 'var(--line-height-normal)', margin: '0' }}>
            Normal (1.5) - var(--line-height-normal)<br />
            Usado en body text y párrafos para una legibilidad óptima en pantalla.
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>Recomendado para: Body text, párrafos</Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ lineHeight: 'var(--line-height-relaxed)', margin: '0' }}>
            Relaxed (1.75) - var(--line-height-relaxed)<br />
            Usado en contenido largo para mejorar la legibilidad y reducir fatiga visual.
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>Recomendado para: Artículos, contenido largo</Text>
        </div>
      </div>
    </div>
  ),
};

/** Combinación de Propiedades - Muestra cómo combinar tamaño, peso y altura */
export const TypographyCombinations: HeadingStory = {
  render: () => (
    <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Heading level={2}>Combinaciones Recomendadas</Heading>
      <Text color="muted">
        Ejemplos de cómo combinar tamaño, peso y altura de línea para diferentes casos de uso.
      </Text>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', lineHeight: 'var(--line-height-tight)', margin: '0' }}>
            Título Principal
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>
            3xl + bold + tight | Usado en: Títulos principales de página
          </Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-semibold)', lineHeight: 'var(--line-height-tight)', margin: '0' }}>
            Subtítulo
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>
            2xl + semibold + tight | Usado en: Subtítulos, secciones
          </Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-normal)', lineHeight: 'var(--line-height-normal)', margin: '0' }}>
            Este es un párrafo de contenido principal. Utiliza tamaño base, peso normal y altura de línea normal para una legibilidad óptima. Es el estilo más común para body text.
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>
            base + normal + normal | Usado en: Body text, párrafos
          </Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', lineHeight: 'var(--line-height-normal)', margin: '0' }}>
            Etiqueta de Campo
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>
            sm + medium + normal | Usado en: Labels, etiquetas
          </Text>
        </div>

        <div style={{ padding: '1rem', backgroundColor: 'var(--color-muted)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-normal)', lineHeight: 'var(--line-height-normal)', margin: '0' }}>
            Texto de Ayuda
          </p>
          <Text size="sm" color="muted" style={{ marginTop: '0.5rem' }}>
            xs + normal + normal | Usado en: Helper text, hints
          </Text>
        </div>
      </div>
    </div>
  ),
};

/** Comparación de Temas - Muestra cómo los componentes se ven en cada tema */
export const ThemeComparison: HeadingStory = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', maxWidth: '1200px' }}>
      <div style={{ padding: '1.5rem', border: '2px solid #2563eb', borderRadius: 'var(--radius-lg)', backgroundColor: 'rgba(37, 99, 235, 0.05)' }}>
        <Heading level={2} size="lg" style={{ color: '#2563eb' }}>Default Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Corporativo | Azul #2563eb | Inter
        </Text>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>

      <div style={{ padding: '1.5rem', border: '2px solid #10b981', borderRadius: 'var(--radius-lg)', backgroundColor: 'rgba(16, 185, 129, 0.05)' }}>
        <Heading level={2} size="lg" style={{ color: '#10b981' }}>Fintech Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Moderno | Verde #10b981 | Roboto
        </Text>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>

      <div style={{ padding: '1.5rem', border: '2px solid #8b5cf6', borderRadius: 'var(--radius-lg)', backgroundColor: 'rgba(139, 92, 246, 0.05)' }}>
        <Heading level={2} size="lg" style={{ color: '#8b5cf6' }}>Healthcare Theme</Heading>
        <Text size="sm" color="muted" style={{ marginBottom: '1rem' }}>
          Cálido | Morado #8b5cf6 | Open Sans
        </Text>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>
    </div>
  ),
};
