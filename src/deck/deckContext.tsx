import { createContext, useContext } from 'react';

export type DeckContextValue = {
  clicks: number;
  isStatic: boolean;
  registerMax?: (at: number) => void;
};

export const DeckCtx = createContext<DeckContextValue>({
  clicks: 0,
  isStatic: false,
});

export function useDeck() {
  return useContext(DeckCtx);
}