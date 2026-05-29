import { useEffect, useRef } from 'react';

/**
 * Custom hook that runs a callback at a fixed interval.
 * Used for the game loop tick.
 *
 * @param {Function} callback - Function to call each tick
 * @param {number|null} delay  - Interval in ms; pass null to pause
 */
export function useGameLoop(callback, delay) {
  const savedCallback = useRef(callback);

  // Always use the latest callback without resetting the interval
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
