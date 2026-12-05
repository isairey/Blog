
import { useEffect } from 'react';

interface KeyboardOptions {
  enabled?: boolean;
  target?: HTMLElement | null;
  preventDefault?: boolean;
}

export function useKeyboard(
  key: string,
  callback: (event: KeyboardEvent) => void,
  options: KeyboardOptions = {}
): void {
  const {
    enabled = true,
    target = null,
    preventDefault = false,
  } = options;

  useEffect(() => {
    if (!enabled) return;

    const element: EventTarget = target ?? window;

    const handleKeyDown = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent;

      if (keyboardEvent.key !== key) return;

      if (preventDefault) {
        keyboardEvent.preventDefault();
      }

      callback(keyboardEvent);
    };

    element.addEventListener('keydown', handleKeyDown);

    return () => {
      element.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, callback, enabled, target, preventDefault]);
}

export default useKeyboard;
