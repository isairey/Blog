
import {
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

interface IntersectionOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useIntersectionObserver<T extends Element = HTMLDivElement>(
  options: IntersectionOptions = {}
): {
  ref: RefObject<T | null>;
  entry: IntersectionObserverEntry | null;
  isIntersecting: boolean;
} {
  const ref = useRef<T>(null);
  const [entry, setEntry] =
    useState<IntersectionObserverEntry | null>(null);

  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    triggerOnce = false,
  } = options;

  useEffect(() => {
    const element = ref.current;

    if (!element || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([observerEntry]) => {
        setEntry(observerEntry);

        if (triggerOnce && observerEntry.isIntersecting) {
          observer.unobserve(observerEntry.target);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, root, rootMargin, triggerOnce]);

  return {
    ref,
    entry,
    isIntersecting: entry?.isIntersecting ?? false,
  };
}

export default useIntersectionObserver;
