import { useEffect, useRef, useState } from "react";

export function useThrottle<T>(value: T, delay = 300): T {
  const [throttledValue, setThrottledValue] = useState(value);

  const lastRan = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();

    if (now - lastRan.current >= delay) {
      setThrottledValue(value);
      lastRan.current = now;
      return;
    }

    timeoutRef.current = setTimeout(
      () => {
        setThrottledValue(value);
        lastRan.current = Date.now();
      },
      delay - (now - lastRan.current),
    );

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay]);

  return throttledValue;
}
