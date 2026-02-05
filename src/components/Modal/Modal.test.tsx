import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from './Modal';

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

describe('Modal', () => {
  describe('Rendering', () => {
    it('renders when open is true', () => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalBody>Test Content</ModalBody>
        </Modal>
      );

      expect(screen.getByTestId('modal')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('does not render when open is false', () => {
      render(
        <Modal open={false} onOpenChange={() => {}}>
          <ModalBody>Test Content</ModalBody>
        </Modal>
      );

      expect(screen.queryByTestId('modal')).not.toBeInTheDocument();
    });

    it('renders in a portal (document.body)', () => {
      const { container } = render(
        <div data-testid="parent">
          <Modal open={true} onOpenChange={() => {}}>
            <ModalBody>Content</ModalBody>
          </Modal>
        </div>
      );

      const parent = container.querySelector('[data-testid="parent"]');
      const modalInParent = parent?.querySelector('[data-testid="modal"]');

      expect(modalInParent).toBeNull();
      expect(document.body.querySelector('[data-testid="modal"]')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it.each(['sm', 'md', 'lg', 'xl', 'full'] as const)('applies %s size class', (size) => {
      render(
        <Modal open={true} onOpenChange={() => {}} size={size}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(screen.getByTestId('modal').className).toContain(size);
    });

    it('defaults to md size', () => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(screen.getByTestId('modal').className).toContain('md');
    });
  });

  describe('Close Interactions', () => {
    it('calls onOpenChange when Escape is pressed', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal open={true} onOpenChange={onOpenChange}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('does not call onOpenChange on Escape when closeOnEsc is false', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal open={true} onOpenChange={onOpenChange} closeOnEsc={false}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });

      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('calls onOpenChange when clicking overlay', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal open={true} onOpenChange={onOpenChange}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.mouseDown(screen.getByTestId('modal-overlay'));

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('does not call onOpenChange when clicking inside modal', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal open={true} onOpenChange={onOpenChange}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.mouseDown(screen.getByTestId('modal'));

      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('does not call onOpenChange on overlay click when closeOnOverlayClick is false', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal open={true} onOpenChange={onOpenChange} closeOnOverlayClick={false}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.mouseDown(screen.getByTestId('modal-overlay'));

      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });

  describe('ARIA Attributes', () => {
    it('has role="dialog"', () => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('has aria-modal="true"', () => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(screen.getByTestId('modal')).toHaveAttribute('aria-modal', 'true');
    });

    it('has aria-labelledby pointing to header', () => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalHeader>Test Title</ModalHeader>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const modal = screen.getByTestId('modal');
      const labelledBy = modal.getAttribute('aria-labelledby');
      const header = document.getElementById(labelledBy!);

      expect(header).toBeInTheDocument();
      expect(header?.textContent).toBe('Test Title');
    });
  });

  describe('Scroll Lock', () => {
    it('locks body scroll when open and preventScroll is true', () => {
      render(
        <Modal open={true} onOpenChange={() => {}} preventScroll={true}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('hidden');
    });

    it('does not lock body scroll when preventScroll is false', () => {
      document.body.style.overflow = 'auto';

      render(
        <Modal open={true} onOpenChange={() => {}} preventScroll={false}>
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('auto');
    });
  });
});

describe('ModalHeader', () => {
  it('renders children as title', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalHeader>My Title</ModalHeader>
      </Modal>
    );

    expect(screen.getByText('My Title')).toBeInTheDocument();
  });

  it('renders close button by default', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalHeader>Title</ModalHeader>
      </Modal>
    );

    expect(screen.getByLabelText('Cerrar modal')).toBeInTheDocument();
  });

  it('hides close button when closeButton is false', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalHeader closeButton={false}>Title</ModalHeader>
      </Modal>
    );

    expect(screen.queryByLabelText('Cerrar modal')).not.toBeInTheDocument();
  });

  it('calls onOpenChange when close button is clicked', () => {
    const onOpenChange = vi.fn();

    render(
      <Modal open={true} onOpenChange={onOpenChange}>
        <ModalHeader>Title</ModalHeader>
      </Modal>
    );

    fireEvent.click(screen.getByLabelText('Cerrar modal'));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('ModalBody', () => {
  it('renders children', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalBody>Body Content</ModalBody>
      </Modal>
    );

    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalBody className="custom-class">
          <span data-testid="body-content">Content</span>
        </ModalBody>
      </Modal>
    );

    const bodyContent = screen.getByTestId('body-content');
    expect(bodyContent.parentElement?.className).toContain('custom-class');
  });
});

describe('ModalFooter', () => {
  it('renders children', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalFooter>
          <button>Action</button>
        </ModalFooter>
      </Modal>
    );

    expect(screen.getByText('Action')).toBeInTheDocument();
  });

  it.each(['left', 'center', 'right', 'space-between'] as const)(
    'applies %s alignment class',
    (align) => {
      render(
        <Modal open={true} onOpenChange={() => {}}>
          <ModalFooter align={align}>
            <button>Action</button>
          </ModalFooter>
        </Modal>
      );

      const footer = screen.getByText('Action').parentElement;
      expect(footer?.className).toContain(`align-${align}`);
    }
  );

  it('defaults to right alignment', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalFooter>
          <button>Action</button>
        </ModalFooter>
      </Modal>
    );

    const footer = screen.getByText('Action').parentElement;
    expect(footer?.className).toContain('align-right');
  });
});

describe('Compound Components', () => {
  it('renders all compound components together', () => {
    render(
      <Modal open={true} onOpenChange={() => {}}>
        <ModalHeader>Header</ModalHeader>
        <ModalBody>Body</ModalBody>
        <ModalFooter>Footer</ModalFooter>
      </Modal>
    );

    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });
});
