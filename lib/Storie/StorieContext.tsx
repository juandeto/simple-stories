import { useState, type ReactNode } from 'react';
import { StorieContext } from './StorieContext.context';

export function StorieProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewedStories, setViewedStories] = useState<Set<string | number>>(
    new Set(),
  );

  const openGallery = (index?: number) => {
    if (index !== undefined) {
      setCurrentIndex(index);
    }
    setIsOpen(true);
  };

  const closeGallery = () => {
    setIsOpen(false);
  };

  const handleSetCurrentIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const markStoryAsViewed = (storyId: string | number) => {
    setViewedStories((prev) => {
      const newSet = new Set(prev);
      newSet.add(storyId);
      return newSet;
    });
  };

  const isStoryViewed = (storyId: string | number) => {
    return viewedStories.has(storyId);
  };

  return (
    <StorieContext.Provider
      value={{
        isOpen,
        currentIndex,
        viewedStories,
        openGallery,
        closeGallery,
        setCurrentIndex: handleSetCurrentIndex,
        markStoryAsViewed,
        isStoryViewed,
      }}
    >
      {children}
    </StorieContext.Provider>
  );
}
