export interface StorieContextType {
  isOpen: boolean;
  currentIndex: number;
  viewedStories: Set<string | number>;
  openGallery: (index?: number) => void;
  closeGallery: () => void;
  setCurrentIndex: (index: number) => void;
  markStoryAsViewed: (storyId: string | number) => void;
  isStoryViewed: (storyId: string | number) => boolean;
}
