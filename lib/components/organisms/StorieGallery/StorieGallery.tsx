import type { Content } from '../../../types';
import SwipeGallery from '../../molecules/SwiperGallery/SwipeGallery';
import { useStorie } from '../../../Storie/useStorie';
import StorieCard from '../StorieCard/StorieCard';

export default function StorieGallery({
  content = [],
}: {
  content: Content[];
}) {
  const { currentIndex, setCurrentIndex } = useStorie();

  const onLastStorie = () => {
    if (currentIndex === content.length - 1) {
      return;
    }
    setCurrentIndex(currentIndex + 1);
  };

  const onFirstStorie = () => {
    if (currentIndex === 0) {
      return;
    }
    setCurrentIndex(currentIndex - 1);
  };

  return (
    <SwipeGallery
      items={content}
      visibleDesktop={3}
      gap={24}
      mainScale={1}
      initialIndex={currentIndex}
      onSlideChange={(index) => setCurrentIndex(index)}
      renderSlide={(context) => {
        const { stories, index } = context;
        const isActive = index === currentIndex;

        return (
          <StorieCard
            stories={stories}
            isActive={isActive}
            onLastStorie={onLastStorie}
            onFirstStorie={onFirstStorie}
            totalContent={content.length}
          />
        );
      }}
    />
  );
}
