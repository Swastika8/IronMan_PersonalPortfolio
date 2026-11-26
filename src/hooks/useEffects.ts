import { createContext, useContext } from 'react';
export const EffectsContext = createContext({ effects: false, toggle: () => {} });
export function useEffects() {
  return useContext(EffectsContext);
}
