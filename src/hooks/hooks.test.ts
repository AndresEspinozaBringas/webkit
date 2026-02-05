import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useFocusTrap } from './useFocusTrap';
import { useScrollLock } from './useScrollLock';
import { useClickOutside } from './useClickOutside';

describe('useFocusTrap', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    container.innerHTML = `
      <button id="btn1">Button 1</button>
      <input id="input1" type="text" />
      <button id="btn2">Button 2</button>
    `;
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('debe hacer focus en el primer elemento cuando se activa', () => {
    const ref = { current: container };
    renderHook(() => useFocusTrap(ref, true));

    expect(document.activeElement).toBe(container.querySelector('#btn1'));
  });

  it('no debe hacer nada cuando isActive es false', () => {
    const initialFocus = document.activeElement;
    const ref = { current: container };
    renderHook(() => useFocusTrap(ref, false));

    expect(document.activeElement).toBe(initialFocus);
  });

  it('debe ciclar el focus con Tab desde el último al primer elemento', () => {
    const ref = { current: container };
    renderHook(() => useFocusTrap(ref, true));

    const btn2 = container.querySelector('#btn2') as HTMLButtonElement;
    btn2.focus();

    const tabEvent = new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
    });
    container.dispatchEvent(tabEvent);

    // El evento fue manejado, el focus debería ir al primer elemento
    expect(document.activeElement).toBe(container.querySelector('#btn1'));
  });

  it('debe ciclar el focus con Shift+Tab desde el primero al último elemento', () => {
    const ref = { current: container };
    renderHook(() => useFocusTrap(ref, true));

    const btn1 = container.querySelector('#btn1') as HTMLButtonElement;
    btn1.focus();

    const shiftTabEvent = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
    });
    container.dispatchEvent(shiftTabEvent);

    expect(document.activeElement).toBe(container.querySelector('#btn2'));
  });

  it('no debe hacer nada si no hay elementos focusables', () => {
    const emptyContainer = document.createElement('div');
    emptyContainer.innerHTML = '<span>No focusable elements</span>';
    document.body.appendChild(emptyContainer);

    const ref = { current: emptyContainer };
    renderHook(() => useFocusTrap(ref, true));

    // No debería lanzar error
    expect(true).toBe(true);

    document.body.removeChild(emptyContainer);
  });
});

describe('useScrollLock', () => {
  const originalOverflow = document.body.style.overflow;
  const originalPaddingRight = document.body.style.paddingRight;

  afterEach(() => {
    document.body.style.overflow = originalOverflow;
    document.body.style.paddingRight = originalPaddingRight;
  });

  it('debe bloquear el scroll cuando isLocked es true', () => {
    renderHook(() => useScrollLock(true));

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('no debe bloquear el scroll cuando isLocked es false', () => {
    document.body.style.overflow = 'auto';
    renderHook(() => useScrollLock(false));

    expect(document.body.style.overflow).toBe('auto');
  });

  it('debe restaurar el overflow original al desmontar', () => {
    document.body.style.overflow = 'scroll';

    const { unmount } = renderHook(() => useScrollLock(true));
    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('scroll');
  });

  it('debe restaurar el overflow cuando isLocked cambia a false', () => {
    document.body.style.overflow = 'visible';

    const { rerender } = renderHook(
      ({ isLocked }) => useScrollLock(isLocked),
      { initialProps: { isLocked: true } }
    );

    expect(document.body.style.overflow).toBe('hidden');

    rerender({ isLocked: false });
    expect(document.body.style.overflow).toBe('visible');
  });
});

describe('useClickOutside', () => {
  let container: HTMLDivElement;
  let outsideElement: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'inside';
    outsideElement = document.createElement('div');
    outsideElement.id = 'outside';

    document.body.appendChild(container);
    document.body.appendChild(outsideElement);
  });

  afterEach(() => {
    document.body.removeChild(container);
    document.body.removeChild(outsideElement);
  });

  it('debe llamar al handler cuando se hace click fuera del elemento', () => {
    const handler = vi.fn();
    const ref = { current: container };

    renderHook(() => useClickOutside(ref, handler));

    const mousedownEvent = new MouseEvent('mousedown', {
      bubbles: true,
    });
    outsideElement.dispatchEvent(mousedownEvent);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('no debe llamar al handler cuando se hace click dentro del elemento', () => {
    const handler = vi.fn();
    const ref = { current: container };

    renderHook(() => useClickOutside(ref, handler));

    const mousedownEvent = new MouseEvent('mousedown', {
      bubbles: true,
    });
    container.dispatchEvent(mousedownEvent);

    expect(handler).not.toHaveBeenCalled();
  });

  it('debe detectar touchstart además de mousedown', () => {
    const handler = vi.fn();
    const ref = { current: container };

    renderHook(() => useClickOutside(ref, handler));

    const touchEvent = new TouchEvent('touchstart', {
      bubbles: true,
    });
    outsideElement.dispatchEvent(touchEvent);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('no debe llamar al handler cuando isActive es false', () => {
    const handler = vi.fn();
    const ref = { current: container };

    renderHook(() => useClickOutside(ref, handler, false));

    const mousedownEvent = new MouseEvent('mousedown', {
      bubbles: true,
    });
    outsideElement.dispatchEvent(mousedownEvent);

    expect(handler).not.toHaveBeenCalled();
  });

  it('debe limpiar los event listeners al desmontar', () => {
    const handler = vi.fn();
    const ref = { current: container };

    const { unmount } = renderHook(() => useClickOutside(ref, handler));
    unmount();

    const mousedownEvent = new MouseEvent('mousedown', {
      bubbles: true,
    });
    outsideElement.dispatchEvent(mousedownEvent);

    expect(handler).not.toHaveBeenCalled();
  });
});
