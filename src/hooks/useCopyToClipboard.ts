
import { useCallback, useState } from 'react';

interface UseCopyToClipboardReturn {
  copied: boolean;
  error: string | null;
  copy: (text: string) => Promise<boolean>;
  reset: () => void;
}

/**
 * useCopyToClipboard
 *
 * Copia texto al portapapeles utilizando la Clipboard API.
 * Incluye fallback para navegadores que no soportan navigator.clipboard.
 */
export function useCopyToClipboard(): UseCopyToClipboardReturn {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setCopied(false);
    setError(null);
  }, []);

  const copy = useCallback(async (text: string): Promise<boolean> => {
    setCopied(false);
    setError(null);

    if (typeof text !== 'string') {
      setError('El contenido debe ser una cadena de texto.');
      return false;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');

        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';

        document.body.appendChild(textarea);
        textarea.select();

        const successful = document.execCommand('copy');
        document.body.removeChild(textarea);

        if (!successful) {
          throw new Error('No fue posible copiar el contenido.');
        }
      }

      setCopied(true);
      return true;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al copiar el contenido.';

      setError(message);
      return false;
    }
  }, []);

  return {
    copied,
    error,
    copy,
    reset,
  };
}

export default useCopyToClipboard;
