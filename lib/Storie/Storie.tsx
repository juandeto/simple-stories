import StorieTrigger from '../components/organisms/StorieTrigger/StorieTrigger';
import StorieGallery from '../components/organisms/StorieGallery/StorieGallery';
import Modal from '../components/molecules/Modal/Modal';
import { StorieProvider } from './StorieContext';
import { useStorie } from './useStorie';
import './Storie.css';
import type { Content, ItemFullfilled } from '../types';

const stories: ItemFullfilled[] = [
  {
    id: 'andes',
    title: 'Amanecer en los Andes',
    description: 'Sesión de fotos a 3.200 msnm con luz dorada.',
    image:
      'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1200&q=80',
    badge: 'Nueva historia',
    accent: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
  },
  {
    id: 'surf',
    title: 'Surf al atardecer',
    description: 'Documental corto sobre la cultura surf en la costa Pacífica.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Detrás de escena',
    accent: 'linear-gradient(135deg, #1c1c1c, #3a1c71)',
  },
  {
    id: 'city',
    title: 'Neones de medianoche',
    description: 'Recorrido nocturno por Tokio con óptica anamórfica.',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Destacado',
    accent: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
  },
  {
    id: 'desert',
    title: 'Ruta del desierto',
    description: 'Roadtrip en 4x4 atravesando dunas gigantes.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    badge: 'Serie limitada',
    accent: 'linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b)',
  },
];

const content: Content[] = [
  {
    id: 'stories',
    stories: stories,
  },
  {
    id: 'stories2',
    stories: stories,
  },
  {
    id: 'stories3',
    stories: stories,
  },
];

function StorieContent() {
  const { isOpen, openGallery, closeGallery, isStoryViewed } = useStorie();

  return (
    <div className="storie">
      <div className="storie__triggers">
        {content.map((content, index) => (
          <StorieTrigger
            key={content.id}
            onClick={() => {
              openGallery(index);
            }}
            wasViewed={isStoryViewed(content.id)}
            srcImg={content.stories[0].image}
          />
        ))}
      </div>
      <Modal isOpen={isOpen} onClose={closeGallery}>
        <StorieGallery content={content} />
      </Modal>
    </div>
  );
}

function Storie() {
  return (
    <StorieProvider>
      <StorieContent />
    </StorieProvider>
  );
}

export default Storie;
