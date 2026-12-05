
import { useEffect } from 'react';

export interface SEOOptions {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function setMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

export function useSEO(options: SEOOptions): void {
  useEffect(() => {
    const {
      title,
      description,
      canonical,
      image,
      type = 'website',
      noIndex = false,
    } = options;

    document.title = title;

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    setMetaTag('property', 'og:title', title);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('property', 'og:type', type);

    setMetaTag(
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    if (image) {
      setMetaTag('property', 'og:image', image);
      setMetaTag('name', 'twitter:image', image);
      setMetaTag('name', 'twitter:card', 'summary_large_image');
    }

    let canonicalElement =
      document.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]'
      );

    if (canonical) {
      if (!canonicalElement) {
        canonicalElement = document.createElement('link');
        canonicalElement.rel = 'canonical';
        document.head.appendChild(canonicalElement);
      }

      canonicalElement.href = canonical;
    } else if (canonicalElement) {
      canonicalElement.remove();
    }
  }, [options]);
}

export default useSEO;
