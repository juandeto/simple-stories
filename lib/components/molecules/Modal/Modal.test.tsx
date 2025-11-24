import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal';

describe('Modal', () => {
  it('debería renderizar el contenido cuando está abierto', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>Contenido del modal</div>
      </Modal>,
    );

    expect(screen.getByText('Contenido del modal')).toBeInTheDocument();
  });

  it('no debería renderizar el contenido cuando está cerrado', () => {
    render(
      <Modal isOpen={false} onClose={() => {}}>
        <div>Contenido del modal</div>
      </Modal>,
    );

    const modal = screen.queryByText('Contenido del modal');
    expect(modal).not.toBeVisible();
  });

  it('debería llamar a onClose cuando se presiona la tecla ESC', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={handleClose}>
        <div>Contenido del modal</div>
      </Modal>,
    );

    await user.keyboard('{Escape}');
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('debería mostrar el botón de cerrar en pantallas tablet en adelante', () => {
    // Mock de matchMedia para simular pantalla iPad (768px en adelante)
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: query === '(min-width: 768px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    // Simular tamaño de pantalla iPad
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    });

    const { container } = render(
      <Modal isOpen={true} onClose={() => {}}>
        <div>Contenido del modal</div>
      </Modal>,
    );

    const closeButton = container.querySelector('.modal__close-button');
    expect(closeButton).toBeInTheDocument();
  });

  it('debería llamar a onClose cuando se hace clic en el botón de cerrar en pantallas tablet en adelante', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    // Mock de matchMedia para simular pantalla iPad
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: query === '(min-width: 768px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    });

    const { container } = render(
      <Modal isOpen={true} onClose={handleClose}>
        <div>Contenido del modal</div>
      </Modal>,
    );

    const closeButton = container.querySelector(
      '.modal__close-button',
    ) as HTMLButtonElement;
    expect(closeButton).toBeInTheDocument();

    if (closeButton) {
      await user.click(closeButton);
      expect(handleClose).toHaveBeenCalledTimes(1);
    }
  });
});
