/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import './SwipeGallery.css';
import type {
  Content,
  RenderSlideProps,
  SwipeGalleryProps,
} from '../../../types';
import { useStorie } from '../../../Storie/useStorie';

const MIN_SWIPE_DISTANCE = 40;
type TrackStyle = CSSProperties & {
  '--gallery-gap'?: string;
  '--slides-per-view'?: string;
  '--main-scale'?: string;
};

function SwipeGallery({
  items = [],
  visibleDesktop = 3,
  gap = 24,
  mainScale = 1.08,
  initialIndex = 0,
  onSlideChange,
  renderSlide,
}: SwipeGalleryProps) {
  const pointer = useRef({ startX: 0, deltaX: 0 });
  const { currentIndex, setCurrentIndex } = useStorie();
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState(0);

  const slidesPerView = useMemo(() => {
    if (!items.length) {
      return 1;
    }
    if (isMobile) {
      return 1;
    }
    return Math.min(Math.max(visibleDesktop, 1), items.length);
  }, [items.length, isMobile, visibleDesktop]);

  const slidePercent = 100 / slidesPerView;

  const clampIndex = (index: number) => {
    if (!items.length) {
      return 0;
    }
    return Math.max(0, Math.min(items.length - 1, index));
  };

  const goToSlide = (nextIndex: number) => {
    setCurrentIndex(clampIndex(nextIndex ?? currentIndex));
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateMatch = () => setIsMobile(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    if (initialIndex !== undefined && initialIndex !== currentIndex) {
      setCurrentIndex(clampIndex(initialIndex));
    }
  }, [initialIndex, currentIndex, clampIndex, setCurrentIndex]);

  useEffect(() => {
    if (!items.length) {
      return;
    }
    onSlideChange?.(currentIndex, items[currentIndex]);
  }, [currentIndex, items, onSlideChange]);

  const resetPointer = () => {
    pointer.current.startX = 0;
    pointer.current.deltaX = 0;
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      return;
    }
    pointer.current.startX = event.touches[0].clientX;
    pointer.current.deltaX = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) {
      return;
    }
    pointer.current.deltaX = event.touches[0].clientX - pointer.current.startX;
    setOffset(pointer.current.deltaX);
  };

  const finalizeDrag = () => {
    if (!isDragging) {
      return;
    }
    const delta = pointer.current.deltaX;
    setIsDragging(false);
    setOffset(0);
    resetPointer();
    if (Math.abs(delta) > MIN_SWIPE_DISTANCE) {
      goToSlide(currentIndex + (delta < 0 ? 1 : -1));
    } else {
      goToSlide(currentIndex);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    }
  };

  // Calcular el desplazamiento para centrar el slide activo
  // El centro del slide activo debe estar en el 50% del viewport
  const translate = `${50 - (currentIndex * slidePercent + slidePercent / 2)}%`;

  const trackStyle: TrackStyle = {
    '--gallery-gap': `${gap}px`,
    '--slides-per-view': String(slidesPerView),
    '--main-scale': String(mainScale),
    gap: `${gap}px`,
    transform: `translate3d(calc(${translate} + ${offset}px), 0, 0)`,
    transition: isDragging
      ? 'none'
      : 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)',
  };

  if (!items.length) {
    return null;
  }

  return (
    <section
      className="swipe-gallery"
      aria-label="Galería deslizable de historias"
    >
      <div
        className="swipe-gallery__viewport"
        role="group"
        aria-roledescription="Carrusel de historias"
      >
        <div
          className="swipe-gallery__track"
          style={trackStyle}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={finalizeDrag}
          onTouchCancel={finalizeDrag}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-live="polite"
        >
          {items?.map((item: Content, index: number) => {
            const isActive = index === currentIndex;

            return (
              <div
                className={[
                  'swipe-gallery__slide',
                  isActive ? 'is-active' : '',
                ].join(' ')}
                key={item.id}
                aria-current={isActive}
              >
                <div className="swipe-gallery__slide-inner">
                  {renderSlide &&
                    renderSlide({
                      stories: item.stories,
                      index,
                      isActive,
                    } as RenderSlideProps)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* <div className="swipe-gallery__controls">
        <button
          type="button"
          className="swipe-gallery__nav-btn"
          onClick={() => goToSlide(currentIndex - 1)}
          disabled={currentIndex === 0}
          aria-label="Slide anterior"
        >
          ←
        </button>
        <div className="swipe-gallery__progress">
          <span>
            {currentIndex + 1} / {items.length}
          </span>
          <div className="swipe-gallery__progress-bar">
            <div
              className="swipe-gallery__progress-thumb"
              style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className="swipe-gallery__nav-btn"
          onClick={() => goToSlide(currentIndex + 1)}
          disabled={currentIndex === items.length - 1}
          aria-label="Slide siguiente"
        >
          →
        </button>
      </div> */}
    </section>
  );
}

export default SwipeGallery;
