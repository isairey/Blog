
import { useCallback, useState } from 'react';

interface ClipboardState {
  copied: boolean;
  error: string | null;
}

export function useClipboard() {
  const [state, setState] = useState<ClipboardState>({
    copied: false,
    error: null,
  });

  const copy = useCallback(async (text: string): Promise<boolean> => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('El portapapeles no está disponible.');
      }

      await navigator.clipboard.writeText(text);

      setState({
        copied: true,
        error: null,
      });

      return true;
    } catch (error) {
      setState({
        copied: false,
        error:
          error instanceof Error
            ? error.message
            : 'No se pudo copiar el contenido.',
      });

      return false;
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      copied: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    copy,
    reset,
  };
}

export const useCopyToClipboard = useClipboard;

export default useClipboard;
