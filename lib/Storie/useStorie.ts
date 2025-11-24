import { useContext } from 'react';
import { StorieContext } from './StorieContext.context';

export function useStorie() {
  const context = useContext(StorieContext);
  if (context === undefined) {
    throw new Error('useStorie debe ser usado dentro de un StorieProvider');
  }
  return context;
}
