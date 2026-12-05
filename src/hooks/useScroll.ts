
import { useEffect, useState } from 'react';

interface ScrollState {
  x: number;
  y: number;
  direction: 'up' | 'down' | null;
  isAtTop: boolean;
  isAtBottom: boolean;
}

const initialState: ScrollState = {
  x: 0,
  y: 0,
  direction: null,
  isAtTop: true,
  isAtBottom: false,
};

export function useScroll(): ScrollState {
  const [scroll, setScroll] = useState(initialState);

  useEffect(() => {
    let frameId = 0;
    let previousY = window.scrollY;

    const updateScroll = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const x = window.scrollX;
        const y = window.scrollY;

        const maxScroll =
          document.documentElement.scrollHeight -
          window.innerHeight;

        setScroll({
          x,
          y,
          direction:
            y === previousY
              ? null
              : y > previousY
                ? 'down'
                : 'up',
          isAtTop: y <= 0,
          isAtBottom: y >= maxScroll - 2,
        });

        previousY = y;
      });
    };

    updateScroll();

    window.addEventListener('scroll', updateScroll, {
      passive: true,
    });

    window.addEventListener('resize', updateScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return scroll;
}

export default useScroll;
