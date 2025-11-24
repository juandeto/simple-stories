import { describe, it, expect, vi } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import StorieCard from './StorieCard';
import type { ItemFullfilled } from '../../../types';
import { StorieProvider } from '../../../Storie/StorieContext';
import { StorieContext } from '../../../Storie/StorieContext.context';

describe('StorieCard', () => {
  const mockStories: ItemFullfilled[] = [
    {
      id: '1',
      title: 'Story 1',
      description: 'Description 1',
      image: 'https://example.com/image1.jpg',
    },
    {
      id: '2',
      title: 'Story 2',
      description: 'Description 2',
      image: 'https://example.com/image2.jpg',
    },
  ];

  const mockOnLastStorie = vi.fn();
  const mockOnFirstStorie = vi.fn();

  it('debería renderizar el botón para avanzar', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const nextButton = screen.getByTestId('next-button');
    expect(nextButton).toBeInTheDocument();
  });

  it('debería renderizar el botón para retroceder', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const prevButton = screen.getByTestId('prev-button');
    expect(prevButton).toBeInTheDocument();
  });

  it('el botón de avanzar debería contener un icono de chevron', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const nextButton = screen.getByTestId('next-button');
    const chevronIcon = within(nextButton).getByTestId('chevron-right-icon');

    expect(chevronIcon).toBeInTheDocument();
    expect(chevronIcon.tagName).toBe('svg');
  });

  it('el botón de retroceder debería contener un icono de chevron', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const prevButton = screen.getByTestId('prev-button');
    const chevronIcon = within(prevButton).getByTestId('chevron-left-icon');

    expect(chevronIcon).toBeInTheDocument();
    expect(chevronIcon.tagName).toBe('svg');
  });

  it('debería renderizar la imagen con el src correspondiente al primer story', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockStories[0].image);
    expect(image).toHaveAttribute('alt', mockStories[0].title);
  });

  it('debería renderizar la imagen con el src correspondiente al story actual', async () => {
    const user = userEvent.setup();
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    // Verificar que inicialmente muestra la primera imagen
    let image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', mockStories[0].image);
    expect(image).toHaveAttribute('alt', mockStories[0].title);

    // Simular cambio de story (avanzar)
    const nextButton = screen.getByTestId('next-button');
    await user.click(nextButton);

    // Verificar que ahora muestra la segunda imagen
    await waitFor(() => {
      image = screen.getByRole('img');
      expect(image).toHaveAttribute('src', mockStories[1].image);
      expect(image).toHaveAttribute('alt', mockStories[1].title);
    });
  });

  it('debería actualizar el src de la imagen cuando cambia el story', async () => {
    const user = userEvent.setup();
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const image = screen.getByRole('img') as HTMLImageElement;
    const nextButton = screen.getByTestId('next-button');

    // Verificar src inicial
    expect(image.src).toContain(mockStories[0].image);

    // Avanzar al siguiente story
    await user.click(nextButton);

    // Verificar que el src cambió
    await waitFor(() => {
      expect(image.src).toContain(mockStories[1].image);
    });
  });

  it('debería mostrar los botones cuando isActive es true', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const prevButton = screen.getByTestId('prev-button');
    const nextButton = screen.getByTestId('next-button');

    expect(prevButton).toBeInTheDocument();
    expect(nextButton).toBeInTheDocument();
  });

  it('no debería mostrar los botones cuando isActive es false', () => {
    render(
      <StorieCard
        stories={mockStories}
        isActive={false}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
    );

    const prevButton = screen.queryByTestId('prev-button');
    const nextButton = screen.queryByTestId('next-button');

    expect(prevButton).not.toBeInTheDocument();
    expect(nextButton).not.toBeInTheDocument();
  });

  it('no debería visualizar el botón prev-button cuando el currentIndex del contexto es 0 y el currentIndex local es 0', () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      return <StorieProvider>{children}</StorieProvider>;
    };

    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
      { wrapper: Wrapper },
    );

    const prevButton = screen.queryByTestId('prev-button');
    expect(prevButton).not.toBeInTheDocument();
  });

  it('no debería visualizar el botón next-button cuando el currentIndex es el ultimo y el currentIndex local el ultimo', async () => {
    const user = userEvent.setup();
    const totalStories = mockStories.length;

    // Crear un wrapper que inicialice el contexto con el último índice
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const [currentIndex, setCurrentIndex] = React.useState(totalStories - 1);

      return (
        <StorieContext.Provider
          value={{
            currentIndex,
            isOpen: false,
            viewedStories: new Set(),
            openGallery: vi.fn(),
            closeGallery: vi.fn(),
            setCurrentIndex,
            markStoryAsViewed: vi.fn(),
            isStoryViewed: vi.fn(),
          }}
        >
          {children}
        </StorieContext.Provider>
      );
    };

    render(
      <StorieCard
        stories={mockStories}
        isActive={true}
        onLastStorie={mockOnLastStorie}
        onFirstStorie={mockOnFirstStorie}
        totalContent={1}
      />,
      { wrapper: Wrapper },
    );

    let currentIndex = 0;

    const nextButton = screen.getByTestId('next-button');
    // Avanzar el índice local hasta el último story
    while (currentIndex !== totalStories - 1) {
      await user.click(nextButton);
      currentIndex++;
    }

    // Verificar que ahora estamos en el último story
    await waitFor(() => {
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute(
        'src',
        mockStories[mockStories.length - 1].image,
      );
    });

    // Verificar que el botón next-button ya no está visible
    const nextButtonAfter = screen.queryByTestId('next-button');

    expect(nextButtonAfter).not.toBeInTheDocument();
  });
});
