import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from '../../src/themes/ThemeProvider';
import { Button } from '../../src/components/Button';
import { Badge } from '../../src/components/Badge';
import { Alert } from '../../src/components/Alert';
import { Input } from '../../src/components/Input';
import { Card } from '../../src/components/Card';
import { Typography } from '../../src/components/Typography';
import { Checkbox } from '../../src/components/Checkbox';
import { Radio } from '../../src/components/Radio';
import { Switch } from '../../src/components/Switch';
import { Select } from '../../src/components/Select';
import { Tabs } from '../../src/components/Tabs';
import { Accordion } from '../../src/components/Accordion';

const meta: Meta = {
  title: 'Theme/Comparison',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const ThemeWrapper = ({
  theme,
  children,
}: {
  theme: 'default' | 'fintech' | 'healthcare';
  children: React.ReactNode;
}) => (
  <ThemeProvider theme={theme}>
    <div
      style={{
        padding: '2rem',
        backgroundColor: 'var(--color-background)',
        color: 'var(--color-foreground)',
        minHeight: '100vh',
      }}
    >
      {children}
    </div>
  </ThemeProvider>
);

const ComponentShowcase = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
    {/* Buttons */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Buttons
      </Typography>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>

    {/* Badges */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Badges
      </Typography>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Badge color="primary">Primary</Badge>
        <Badge color="secondary">Secondary</Badge>
        <Badge color="success">Success</Badge>
        <Badge color="warning">Warning</Badge>
        <Badge color="error">Error</Badge>
        <Badge variant="soft" color="primary">
          Soft Primary
        </Badge>
      </div>
    </div>

    {/* Alerts */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Alerts
      </Typography>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Alert type="success">Success alert message</Alert>
        <Alert type="warning">Warning alert message</Alert>
        <Alert type="error">Error alert message</Alert>
        <Alert type="info">Info alert message</Alert>
      </div>
    </div>

    {/* Input */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Input
      </Typography>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input placeholder="Default input" />
        <Input placeholder="Input with error" error />
        <Input placeholder="Disabled input" disabled />
      </div>
    </div>

    {/* Card */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Card
      </Typography>
      <Card>
        <Typography variant="h4">Card Title</Typography>
        <Typography>This is a card component with content inside.</Typography>
      </Card>
    </div>

    {/* Checkboxes */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Checkboxes
      </Typography>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Disabled" disabled />
      </div>
    </div>

    {/* Radio */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Radio
      </Typography>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Radio label="Option 1" name="radio-group" />
        <Radio label="Option 2" name="radio-group" defaultChecked />
        <Radio label="Option 3" name="radio-group" />
      </div>
    </div>

    {/* Switch */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Switch
      </Typography>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Switch label="Off" />
        <Switch label="On" defaultChecked />
        <Switch label="Disabled" disabled />
      </div>
    </div>

    {/* Select */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Select
      </Typography>
      <Select>
        <option>Select an option</option>
        <option>Option 1</option>
        <option>Option 2</option>
        <option>Option 3</option>
      </Select>
    </div>

    {/* Tabs */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Tabs
      </Typography>
      <Tabs defaultValue="tab1">
        <Tabs.List>
          <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
          <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
          <Tabs.Trigger value="tab3">Tab 3</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="tab1">Content for tab 1</Tabs.Content>
        <Tabs.Content value="tab2">Content for tab 2</Tabs.Content>
        <Tabs.Content value="tab3">Content for tab 3</Tabs.Content>
      </Tabs>
    </div>

    {/* Accordion */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Accordion
      </Typography>
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Section 1</Accordion.Trigger>
          <Accordion.Content>Content for section 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Section 2</Accordion.Trigger>
          <Accordion.Content>Content for section 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>

    {/* Typography */}
    <div>
      <Typography variant="h3" style={{ marginBottom: '1rem' }}>
        Typography
      </Typography>
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="body">Body text</Typography>
      <Typography variant="small">Small text</Typography>
    </div>
  </div>
);

export const AllThemesComparison: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
        padding: '2rem',
        backgroundColor: '#f5f5f5',
      }}
    >
      {/* Default Theme */}
      <div style={{ border: '2px solid #2563eb', borderRadius: '8px' }}>
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#2563eb',
            color: 'white',
            borderRadius: '6px 6px 0 0',
          }}
        >
          <Typography variant="h3" style={{ color: 'white', margin: 0 }}>
            Default Theme
          </Typography>
          <Typography style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>
            Corporativo • Inter • Azul
          </Typography>
        </div>
        <ThemeWrapper theme="default">
          <ComponentShowcase />
        </ThemeWrapper>
      </div>

      {/* Fintech Theme */}
      <div style={{ border: '2px solid #10b981', borderRadius: '8px' }}>
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#10b981',
            color: 'white',
            borderRadius: '6px 6px 0 0',
          }}
        >
          <Typography variant="h3" style={{ color: 'white', margin: 0 }}>
            Fintech Theme
          </Typography>
          <Typography style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>
            Moderno • Roboto • Verde
          </Typography>
        </div>
        <ThemeWrapper theme="fintech">
          <ComponentShowcase />
        </ThemeWrapper>
      </div>

      {/* Healthcare Theme */}
      <div style={{ border: '2px solid #8b5cf6', borderRadius: '8px' }}>
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#8b5cf6',
            color: 'white',
            borderRadius: '6px 6px 0 0',
          }}
        >
          <Typography variant="h3" style={{ color: 'white', margin: 0 }}>
            Healthcare Theme
          </Typography>
          <Typography style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>
            Accesible • Open Sans • Morado
          </Typography>
        </div>
        <ThemeWrapper theme="healthcare">
          <ComponentShowcase />
        </ThemeWrapper>
      </div>
    </div>
  ),
};

export const DefaultTheme: StoryObj = {
  render: () => (
    <ThemeWrapper theme="default">
      <ComponentShowcase />
    </ThemeWrapper>
  ),
};

export const FintechTheme: StoryObj = {
  render: () => (
    <ThemeWrapper theme="fintech">
      <ComponentShowcase />
    </ThemeWrapper>
  ),
};

export const HealthcareTheme: StoryObj = {
  render: () => (
    <ThemeWrapper theme="healthcare">
      <ComponentShowcase />
    </ThemeWrapper>
  ),
};

export const ColorPalette: StoryObj = {
  render: () => (
    <div style={{ padding: '2rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}
      >
        {/* Default Theme Colors */}
        <div>
          <Typography variant="h3" style={{ marginBottom: '1rem' }}>
            Default Theme
          </Typography>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#2563eb',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Primary: #2563eb
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#10b981',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Success: #10b981
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#f59e0b',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Warning: #f59e0b
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#ef4444',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Error: #ef4444
            </div>
          </div>
        </div>

        {/* Fintech Theme Colors */}
        <div>
          <Typography variant="h3" style={{ marginBottom: '1rem' }}>
            Fintech Theme
          </Typography>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#10b981',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Primary: #10b981
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#059669',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Success: #059669
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#d97706',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Warning: #d97706
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#dc2626',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Error: #dc2626
            </div>
          </div>
        </div>

        {/* Healthcare Theme Colors */}
        <div>
          <Typography variant="h3" style={{ marginBottom: '1rem' }}>
            Healthcare Theme
          </Typography>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#8b5cf6',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Primary: #8b5cf6
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#7c3aed',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Success: #7c3aed
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#f59e0b',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Warning: #f59e0b
            </div>
            <div
              style={{
                padding: '1rem',
                backgroundColor: '#ef4444',
                color: 'white',
                borderRadius: '4px',
              }}
            >
              Error: #ef4444
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const TypographyComparison: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        padding: '2rem',
      }}
    >
      <ThemeWrapper theme="default">
        <Typography variant="h3" style={{ marginBottom: '1rem' }}>
          Default (Inter)
        </Typography>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="body">Body text with Inter font</Typography>
      </ThemeWrapper>

      <ThemeWrapper theme="fintech">
        <Typography variant="h3" style={{ marginBottom: '1rem' }}>
          Fintech (Roboto)
        </Typography>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="body">Body text with Roboto font</Typography>
      </ThemeWrapper>

      <ThemeWrapper theme="healthcare">
        <Typography variant="h3" style={{ marginBottom: '1rem' }}>
          Healthcare (Open Sans)
        </Typography>
        <Typography variant="h1">Heading 1</Typography>
        <Typography variant="h2">Heading 2</Typography>
        <Typography variant="body">Body text with Open Sans font</Typography>
      </ThemeWrapper>
    </div>
  ),
};
