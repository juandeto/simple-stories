import { createContext } from 'react';
import type { StorieContextType } from './StorieContext.types';

export const StorieContext = createContext<StorieContextType | undefined>(undefined);

