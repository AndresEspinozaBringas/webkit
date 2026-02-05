import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import fc from 'fast-check';
import { Heading, Text, Label } from './Typography';

/**
 * Property-Based Tests for Typography Components
 * **Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8**
 */

afterEach(() => {
  cleanup();
});

describe('Typography Property Tests', () => {
  /**
   * Property 14: Heading semantic rendering
   * For any Heading with level prop (1-6), the component SHALL render
   * the corresponding HTML element (h1-h6).
   * **Validates: Requirements 4.1**
   */
  it('renders correct heading element for any level', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 6 }),
        (level) => {
          cleanup();
          render(<Heading level={level as 1 | 2 | 3 | 4 | 5 | 6}>Title</Heading>);
          
          const heading = screen.getByRole('heading', { level });
          expect(heading).toBeInTheDocument();
          expect(heading.tagName.toLowerCase()).toBe(`h${level}`);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 15: Typography styling props
   * For any Typography component with size, weight, color, or align props,
   * the corresponding CSS classes SHALL be applied.
   * **Validates: Requirements 4.2, 4.3, 4.4, 4.5, 4.6**
   */
  it('applies correct styling classes for Heading', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'),
        fc.constantFrom('normal', 'medium', 'semibold', 'bold'),
        fc.constantFrom('default', 'muted', 'primary', 'secondary'),
        fc.constantFrom('left', 'center', 'right'),
        (size, weight, color, align) => {
          cleanup();
          const { container } = render(
            <Heading level={1} size={size} weight={weight} color={color} align={align}>
              Title
            </Heading>
          );
          
          const heading = container.firstChild as HTMLElement;
          expect(heading.className).toContain(`heading--${size}`);
          expect(heading.className).toContain(`weight--${weight}`);
          expect(heading.className).toContain(`color--${color}`);
          expect(heading.className).toContain(`align--${align}`);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  it('applies correct styling classes for Text', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('xs', 'sm', 'base', 'lg', 'xl'),
        fc.constantFrom('normal', 'medium', 'semibold', 'bold'),
        fc.constantFrom('default', 'muted', 'primary', 'secondary'),
        fc.constantFrom('left', 'center', 'right'),
        (size, weight, color, align) => {
          cleanup();
          const { container } = render(
            <Text size={size} weight={weight} color={color} align={align}>
              Content
            </Text>
          );
          
          const text = container.firstChild as HTMLElement;
          expect(text.className).toContain(`text--${size}`);
          expect(text.className).toContain(`weight--${weight}`);
          expect(text.className).toContain(`color--${color}`);
          expect(text.className).toContain(`align--${align}`);
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });

  /**
   * Property 16: Label props
   * For any Label with htmlFor prop, the attribute SHALL be applied.
   * For any Label with required=true, a required indicator SHALL be visible.
   * **Validates: Requirements 4.7, 4.8**
   */
  it('applies Label props correctly', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        fc.option(fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0)),
        (required, htmlForOpt) => {
          cleanup();
          const htmlFor = htmlForOpt ?? undefined;
          
          render(
            <Label required={required} htmlFor={htmlFor}>
              Field Label
            </Label>
          );
          
          const label = screen.getByText('Field Label').closest('label');
          
          if (htmlFor) {
            expect(label).toHaveAttribute('for', htmlFor);
          }
          
          if (required) {
            expect(screen.getByText('*')).toBeInTheDocument();
          } else {
            expect(screen.queryByText('*')).not.toBeInTheDocument();
          }
          cleanup();
        }
      ),
      { numRuns: 50 }
    );
  });
});
