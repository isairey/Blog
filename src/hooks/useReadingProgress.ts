
import { useEffect, useState } from 'react';

export function useReadingProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const calculateProgress = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;

        const scrollableHeight =
          document.documentElement.scrollHeight -
          window.innerHeight;

        if (scrollableHeight <= 0) {
          setProgress(100);
          return;
        }

        const percentage =
          (scrollTop / scrollableHeight) * 100;

        setProgress(
          Math.min(100, Math.max(0, Math.round(percentage)))
        );
      });
    };

    calculateProgress();

    window.addEventListener('scroll', calculateProgress, {
      passive: true,
    });

    window.addEventListener('resize', calculateProgress);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, []);

  return progress;
}

export default useReadingProgress;
