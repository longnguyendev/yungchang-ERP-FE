import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Returns a throttled version of the value that updates at most once per `delay` ms.
 * Useful for search inputs to avoid firing requests on every keystroke.
 *
 * @param value  The source value to throttle
 * @param delay  Throttle interval in milliseconds (default 300)
 * @returns      The throttled value
 *
 * @example
 * const [search, setSearch] = useState("");
 * const throttledSearch = useThrottle(search, 300);
 * // use throttledSearch in your query
 */
export function useThrottle<T>(value: T, delay = 300): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    const now = Date.now();
    const elapsed = now - lastRan.current;

    // If enough time has passed since the last update, update immediately
    if (elapsed >= delay) {
      lastRan.current = now;
      setThrottledValue(value);
    } else {
      // Otherwise, schedule an update for the remaining time
      clearTimer();
      timeoutRef.current = setTimeout(
        () => {
          lastRan.current = Date.now();
          setThrottledValue(value);
        },
        delay - elapsed,
      );
    }

    return clearTimer;
  }, [value, delay, clearTimer]);

  return throttledValue;
}
