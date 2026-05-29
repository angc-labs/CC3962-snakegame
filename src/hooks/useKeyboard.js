import { useEffect } from 'react';

const KEY_TO_DIR = {
  ArrowUp:    { x: 0,  y: -1 },
  ArrowDown:  { x: 0,  y:  1 },
  ArrowLeft:  { x: -1, y:  0 },
  ArrowRight: { x: 1,  y:  0 },
  w: { x: 0,  y: -1 },
  s: { x: 0,  y:  1 },
  a: { x: -1, y:  0 },
  d: { x: 1,  y:  0 },
};

/**
 * Custom hook that listens for keyboard direction input and calls
 * onDirectionChange with the new direction vector.
 *
 * @param {Function} onDirectionChange - Called with {x, y} direction
 * @param {boolean}  active            - Whether to listen for keys
 */
export function useKeyboard(onDirectionChange, active) {
  useEffect(() => {
    if (!active) return;

    const handleKey = (e) => {
      const dir = KEY_TO_DIR[e.key];
      if (dir) {
        e.preventDefault();
        onDirectionChange(dir);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onDirectionChange, active]);
}
