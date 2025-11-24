import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import StorieTrigger from './StorieTrigger';

describe('StorieTrigger', () => {
  it('debería tener un elemento imagen como hijo del botón cuando se proporciona srcImg', () => {
    const handleClick = vi.fn();
    const testSrcImg = 'https://example.com/test-image.jpg';
    render(<StorieTrigger onClick={handleClick} srcImg={testSrcImg} />);

    const button = screen.getByRole('button');
    const image = within(button).getByRole('img');

    expect(image).toBeInTheDocument();
    expect(image.tagName).toBe('IMG');
  });

  it('debería usar la propiedad srcImg como src de la imagen', () => {
    const handleClick = vi.fn();
    const testSrcImg = 'https://example.com/test-image.jpg';
    render(<StorieTrigger onClick={handleClick} srcImg={testSrcImg} />);

    const button = screen.getByRole('button');
    const image = within(button).getByRole('img') as HTMLImageElement;

    expect(image).toHaveAttribute('src', testSrcImg);
  });

  it('debería tener el degradado por defecto cuando wasViewed es false', () => {
    const handleClick = vi.fn();
    render(<StorieTrigger onClick={handleClick} />);

    const button = screen.getByRole('button');
    const styles = window.getComputedStyle(button);
    const backgroundImage = styles.backgroundImage;

    expect(backgroundImage).not.toBe('none');
    expect(backgroundImage).not.toBe('');
  });

  it('no debería tener la clase was-viewed cuando wasViewed es true', () => {
    const handleClick = vi.fn();
    render(<StorieTrigger onClick={handleClick} wasViewed={false} />);

    const button = screen.getByRole('button');

    expect(button).not.toHaveClass('was-viewed');
  });

  it('debería tener la clase was-viewed cuando wasViewed es true', () => {
    const handleClick = vi.fn();
    render(<StorieTrigger onClick={handleClick} wasViewed={true} />);

    const button = screen.getByRole('button');

    expect(button).toHaveClass('was-viewed');
  });

  it('no debería tener la clase was-viewed cuando wasViewed es false', () => {
    const handleClick = vi.fn();
    render(<StorieTrigger onClick={handleClick} wasViewed={false} />);

    const button = screen.getByRole('button');

    expect(button).not.toHaveClass('was-viewed');
  });
});
