import { type PropsWithChildren, useEffect } from 'react';
import './Modal.css';

export default function Modal({
  children,
  isOpen,
  onClose,
}: PropsWithChildren<{
  isOpen: boolean;
  onClose: () => void;
}>) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div className={`modal ${isOpen ? 'is-open' : ''}`}>
      <div className="modal__overlay" />
      <button
        className="modal__close-button"
        onClick={onClose}
        aria-label="Cerrar modal"
      >
        ×
      </button>
      <div className="modal__content">{children}</div>
    </div>
  );
}
