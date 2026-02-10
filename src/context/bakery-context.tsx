'use client';

import { createContext, useContext, ReactNode } from 'react';

// From Firestore schema
export type Bakery = {
  id: string;
  name: string;
  customUrl: string;
  logoUrl?: string;
};

const BakeryContext = createContext<Bakery | null>(null);

export const BakeryProvider = ({ children, bakery }: { children: ReactNode; bakery: Bakery }) => {
  return <BakeryContext.Provider value={bakery}>{children}</BakeryContext.Provider>;
};

export const useBakery = (): Bakery => {
  const context = useContext(BakeryContext);
  if (!context) {
    throw new Error('useBakery must be used within a BakeryProvider');
  }
  return context;
};
