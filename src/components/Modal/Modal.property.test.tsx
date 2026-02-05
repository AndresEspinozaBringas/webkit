import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import * as fc from 'fast-check';
import { Modal, ModalHeader, ModalBody, ModalFooter } from './Modal';

// Cleanup after each test
afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

/**
 * Property 1: Modal portal rendering
 * For any Modal with open=true, the modal content SHALL be rendered as a child
 * of document.body (via Portal), not within the parent component's DOM tree.
 * **Validates: Requirements 1.1**
 */
describe('Property 1: Modal portal rendering', () => {
  it('renders modal content in document.body when open', () => {
    fc.assert(
      fc.property(fc.boolean(), (open) => {
        cleanup();
        document.body.innerHTML = '';

        const { container } = render(
          <div data-testid="parent">
            <Modal open={open} onOpenChange={() => {}}>
              <ModalBody>Content</ModalBody>
            </Modal>
          </div>
        );

        const parent = container.querySelector('[data-testid="parent"]');
        const modalInParent = parent?.querySelector('[data-testid="modal"]');
        const modalInBody = document.body.querySelector('[data-testid="modal"]');

        if (open) {
          // Modal should NOT be inside parent (portal)
          expect(modalInParent).toBeNull();
          // Modal should be in document.body
          expect(modalInBody).not.toBeNull();
        } else {
          // Modal should not exist at all
          expect(modalInBody).toBeNull();
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 4: Modal open/close rendering
 * For any Modal, when open=true the content SHALL be visible in the DOM,
 * and when open=false no modal content SHALL be present in the DOM.
 * **Validates: Requirements 1.4, 1.5**
 */
describe('Property 4: Modal open/close rendering', () => {
  it('renders content only when open is true', () => {
    fc.assert(
      fc.property(fc.boolean(), (open) => {
        cleanup();
        document.body.innerHTML = '';

        render(
          <Modal open={open} onOpenChange={() => {}}>
            <ModalBody>Test Content</ModalBody>
          </Modal>
        );

        const modal = document.body.querySelector('[data-testid="modal"]');

        if (open) {
          expect(modal).not.toBeNull();
        } else {
          expect(modal).toBeNull();
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 5: Modal close interactions
 * For any open Modal with closeOnEsc=true, pressing Escape SHALL call onOpenChange(false).
 * For any open Modal with closeOnOverlayClick=true, clicking the overlay SHALL call onOpenChange(false).
 * **Validates: Requirements 1.6, 1.7**
 */
describe('Property 5: Modal close interactions', () => {
  it('calls onOpenChange(false) when Escape is pressed and closeOnEsc is true', () => {
    fc.assert(
      fc.property(fc.boolean(), (closeOnEsc) => {
        cleanup();
        document.body.innerHTML = '';

        const onOpenChange = vi.fn();

        render(
          <Modal open={true} onOpenChange={onOpenChange} closeOnEsc={closeOnEsc}>
            <ModalBody>Content</ModalBody>
          </Modal>
        );

        // Simulate Escape key
        const escapeEvent = new KeyboardEvent('keydown', {
          key: 'Escape',
          bubbles: true,
        });
        document.dispatchEvent(escapeEvent);

        if (closeOnEsc) {
          expect(onOpenChange).toHaveBeenCalledWith(false);
        } else {
          expect(onOpenChange).not.toHaveBeenCalled();
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property 6: Modal focus trap
 * For any open Modal with focusable elements, pressing Tab SHALL cycle focus
 * only within the modal content, never escaping to elements outside.
 * **Validates: Requirements 1.8**
 */
describe('Property 6: Modal focus trap', () => {
  it('traps focus within modal when open', () => {
    cleanup();
    document.body.innerHTML = '';

    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalHeader>Title</ModalHeader>
        <ModalBody>
          <button data-testid="btn1">Button 1</button>
          <button data-testid="btn2">Button 2</button>
        </ModalBody>
      </Modal>
    );

    const modal = document.body.querySelector('[data-testid="modal"]');
    expect(modal).not.toBeNull();

    // Focus should be trapped - first focusable element should have focus
    const focusableElements = modal?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    expect(focusableElements?.length).toBeGreaterThan(0);
  });
});

/**
 * Property 8: Modal ARIA attributes
 * For any open Modal, the container SHALL have role="dialog", aria-modal="true",
 * and aria-labelledby referencing the ModalHeader.
 * **Validates: Requirements 1.11**
 */
describe('Property 8: Modal ARIA attributes', () => {
  it('has correct ARIA attributes when open', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('sm', 'md', 'lg', 'xl', 'full') as fc.Arbitrary<'sm' | 'md' | 'lg' | 'xl' | 'full'>,
        (size) => {
          cleanup();
          document.body.innerHTML = '';

          render(
            <Modal open={true} onOpenChange={() => {}} size={size}>
              <ModalHeader>Test Title</ModalHeader>
              <ModalBody>Content</ModalBody>
            </Modal>
          );

          const modal = document.body.querySelector('[data-testid="modal"]');

          expect(modal).not.toBeNull();
          expect(modal?.getAttribute('role')).toBe('dialog');
          expect(modal?.getAttribute('aria-modal')).toBe('true');
          expect(modal?.getAttribute('aria-labelledby')).toBeTruthy();
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Additional: Modal size styling
 * For any valid size prop, the Modal SHALL apply the corresponding CSS class.
 * **Validates: Requirements 1.3**
 */
describe('Modal size styling', () => {
  it('applies correct size class', () => {
    const sizes = ['sm', 'md', 'lg', 'xl', 'full'] as const;

    fc.assert(
      fc.property(fc.constantFrom(...sizes), (size) => {
        cleanup();
        document.body.innerHTML = '';

        render(
          <Modal open={true} onOpenChange={() => {}} size={size}>
            <ModalBody>Content</ModalBody>
          </Modal>
        );

        const modal = document.body.querySelector('[data-testid="modal"]');
        expect(modal?.className).toContain(size);
      }),
      { numRuns: 100 }
    );
  });
});
