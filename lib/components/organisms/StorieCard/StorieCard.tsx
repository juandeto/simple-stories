import { useMemo, useState, useContext } from 'react';
import type { ItemFullfilled } from '../../../types';
import './StorieCard.css';
import { useStorie } from '../../../Storie/useStorie';

interface StorieCardProps {
  stories: ItemFullfilled[];
  isActive: boolean;
  onLastStorie: () => void;
  onFirstStorie: () => void;
  totalContent: number;
}

export default function StorieCard({
  stories,
  isActive,
  onLastStorie,
  onFirstStorie,
  totalContent,
}: StorieCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const context = useStorie();
  const contextCurrentIndex = context?.currentIndex ?? 0;

  console.log('currentIndex', currentIndex);

  const currentStory = useMemo(
    () => stories[currentIndex],
    [currentIndex, stories],
  );

  const hasNoStories = useMemo(
    () => !stories || stories.length === 0,
    [stories],
  );

  const advance = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex <= stories.length - 1) {
      setCurrentIndex(nextIndex);
    } else {
      onLastStorie();
    }
    restartTimer();
  };

  const goBack = () => {
    const nextIndex = currentIndex - 1;
    if (nextIndex >= 0) {
      setCurrentIndex(nextIndex);
    } else {
      onFirstStorie();
    }
    restartTimer();
  };

  const restartTimer = () => {};

  // Determinar si se debe mostrar el botón prev-button
  // No se muestra cuando hay contexto Y el currentIndex del contexto es 0 y el currentIndex local es 0
  const shouldShowPrevButton =
    context === undefined || !(contextCurrentIndex === 0 && currentIndex === 0);

  // Determinar si se debe mostrar el botón next-button
  // No se muestra cuando hay contexto Y el currentIndex del contexto es el último y el currentIndex local es el último
  const lastIndex = stories.length - 1;

  const shouldShowNextButton =
    context === undefined ||
    !(contextCurrentIndex === totalContent - 1 && currentIndex === lastIndex);

  return (
    <div className={`storie-card ${isActive ? 'is-active' : ''}`}>
      <div className="storie-card__content">
        {!hasNoStories ? (
          <>
            <div className="storie-card__content-image">
              <img src={currentStory.image} alt={currentStory.title} />
            </div>
            <div className="storie-card__content-body">
              <h2>{currentStory.title}</h2>
              <p>{currentStory.description}</p>
            </div>
          </>
        ) : (
          <div className="storie-card__no-stories">No stories</div>
        )}
      </div>

      {isActive && (
        <div className="storie-card__controls">
          {shouldShowPrevButton && (
            <button
              type="button"
              onClick={goBack}
              aria-label="Anterior"
              data-testid="prev-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                data-testid="chevron-left-icon"
              >
                <path
                  d="M10 12L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
          {shouldShowNextButton && (
            <button
              type="button"
              onClick={advance}
              aria-label="Siguiente"
              data-testid="next-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                data-testid="chevron-right-icon"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
