import { ReactNode } from 'react';

type BasicContent = {
  id: string | number;
  stories: ItemFullfilled[];
};

// Tipo genérico que garantiza tener al menos ItemBasic como mínimo
// T debe extender ItemBasic, asegurando que siempre tenga id y stories
// Permite agregar propiedades adicionales mientras mantiene ItemBasic como base
type Content<T extends BasicContent = BasicContent> = T;

type MinStorie = {
  id: string | number;
  title: string;
  image: string;
};

interface ItemFullfilled extends MinStorie {
  description: string;
  badge?: string;
  accent?: string;
}

type SwipeGalleryProps = {
  items: Content[];
  visibleDesktop?: number;
  gap?: number;
  mainScale?: number;
  initialIndex?: number;
  onSlideChange?: (index: number, item: Content) => void;
  renderSlide?: (context: {
    stories: Content['stories'];
    index: number;
    isActive: boolean;
  }) => ReactNode;
};

type RenderSlideProps = {
  stories: Content['stories'];
  index: number;
  isActive: boolean;
};

export type {
  BasicContent,
  Content,
  ItemFullfilled,
  SwipeGalleryProps,
  RenderSlideProps,
};
