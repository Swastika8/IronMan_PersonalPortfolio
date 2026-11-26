import { useSyncExternalStore, type ReactNode } from 'react';
import { EffectsContext } from '../hooks/useEffects';
const eventName = 'universe-effects-change';
let memoryPreference = true;
function snapshot() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    return !reduced && window.localStorage.getItem('universe-effects') !== 'off';
  } catch {
    return !reduced && memoryPreference;
  }
}
function subscribe(callback: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  window.addEventListener('storage', callback);
  window.addEventListener(eventName, callback);
  return () => {
    media.removeEventListener('change', callback);
    window.removeEventListener('storage', callback);
    window.removeEventListener(eventName, callback);
  };
}
export function EffectsProvider({ children }: { children: ReactNode }) {
  const effects = useSyncExternalStore(subscribe, snapshot, () => false);
  const toggle = () => {
    memoryPreference = !effects;
    try {
      localStorage.setItem('universe-effects', effects ? 'off' : 'on');
    } catch {
      /* Memory preference supports restricted storage environments. */
    }
    window.dispatchEvent(new Event(eventName));
  };
  return (
    <EffectsContext.Provider value={{ effects, toggle }}>
      <div className="universe" data-effects={effects ? 'on' : 'off'}>
        {children}
      </div>
    </EffectsContext.Provider>
  );
}
