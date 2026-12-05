
import { useMemo } from 'react';

import {
  calculateReadingTime,
  formatReadingTime,
  getReadingStatistics,
} from '../utils/reading-time.utils';

import type {
  ReadingTimeOptions,
  ReadingStatistics,
} from '../utils/reading-time.utils';

import type { ArticleContent } from '../types/article.types';

export interface UseReadingTimeOptions extends ReadingTimeOptions {
  content: ArticleContent;
}

export interface UseReadingTimeReturn {
  words: number;
  minutes: number;
  formattedTime: string;
  wordsPerMinute: number;
  statistics: ReadingStatistics;
}

/**
 * useReadingTime
 *
 * Calcula el tiempo estimado de lectura de un artículo.
 *
 * Características:
 * - Analiza contenido Markdown, HTML y MDX.
 * - Calcula palabras y tiempo estimado.
 * - Permite configurar palabras por minuto.
 * - Permite establecer un tiempo mínimo de lectura.
 * - Genera estadísticas del contenido.
 */
export function useReadingTime({
  content,
  wordsPerMinute = 200,
  minimumMinutes = 1,
}: UseReadingTimeOptions): UseReadingTimeReturn {

  const statistics = useMemo(
    () =>
      getReadingStatistics(content, {
        wordsPerMinute,
        minimumMinutes,
      }),
    [content, wordsPerMinute, minimumMinutes],
  );

  const minutes = useMemo(
    () =>
      calculateReadingTime(statistics.words, {
        wordsPerMinute,
        minimumMinutes,
      }),
    [statistics.words, wordsPerMinute, minimumMinutes],
  );

  const formattedTime = useMemo(
    () => formatReadingTime(minutes),
    [minutes],
  );

  return {
    words: statistics.words,
    minutes,
    formattedTime,
    wordsPerMinute,
    statistics,
  };
}

export default useReadingTime;
