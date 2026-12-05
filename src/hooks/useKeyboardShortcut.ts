
import { useEffect, useRef } from 'react';

export interface KeyboardShortcutOptions {
  /** Evita que el navegador ejecute la acción predeterminada. */
  preventDefault?: boolean;

  /** Evita la propagación del evento. */
  stopPropagation?: boolean;

  /** Permite ejecutar el atajo aunque haya un input enfocado. */
  enableOnFormTags?: boolean;

  /** Permite ejecutar el atajo mientras el usuario mantiene presionada una tecla modificadora. */
  enableOnContentEditable?: boolean;

  /** Ejecuta el atajo solamente cuando la pestaña está visible. */
  requireActiveTab?: boolean;
}

type KeyboardShortcutCallback = (event: KeyboardEvent) => void;

const FORM_TAGS = ['INPUT', 'TEXTAREA', 'SELECT'];

function normalizeKey(key: string): string {
  const aliases: Record<string, string> = {
    esc: 'escape',
    spacebar: ' ',
    space: ' ',
    up: 'arrowup',
    down: 'arrowdown',
    left: 'arrowleft',
    right: 'arrowright',
    del: 'delete',
  };

  return aliases[key.toLowerCase()] ?? key.toLowerCase();
}

function matchesShortcut(
  event: KeyboardEvent,
  shortcut: string,
): boolean {
  const parts = shortcut
    .toLowerCase()
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) return false;

  const key = normalizeKey(parts[parts.length - 1]);
  const modifiers = parts.slice(0, -1);

  const requiresCtrl = modifiers.includes('ctrl') || modifiers.includes('control');
  const requiresMeta = modifiers.includes('meta') || modifiers.includes('cmd');
  const requiresAlt = modifiers.includes('alt') || modifiers.includes('option');
  const requiresShift = modifiers.includes('shift');

  if (event.ctrlKey !== requiresCtrl) return false;
  if (event.metaKey !== requiresMeta) return false;
  if (event.altKey !== requiresAlt) return false;
  if (event.shiftKey !== requiresShift) return false;

  return normalizeKey(event.key) === key;
}

/**
 * useKeyboardShortcut
 *
 * Registra atajos de teclado globales o locales.
 *
 * Ejemplo:
 * useKeyboardShortcut('ctrl+k', () => openSearch());
 */
export function useKeyboardShortcut(
  shortcut: string,
  callback: KeyboardShortcutCallback,
  options: KeyboardShortcutOptions = {},
): void {
  const callbackRef = useRef(callback);

  const {
    preventDefault = true,
    stopPropagation = false,
    enableOnFormTags = false,
    enableOnContentEditable = false,
    requireActiveTab = true,
  } = options;

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!shortcut.trim()) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (requireActiveTab && document.visibilityState !== 'visible') {
        return;
      }

      const target = event.target;

      if (!enableOnFormTags && target instanceof HTMLElement) {
        if (
          FORM_TAGS.includes(target.tagName) ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (
        !enableOnContentEditable &&
        target instanceof HTMLElement &&
        target.isContentEditable
      ) {
        return;
      }

      if (!matchesShortcut(event, shortcut)) return;

      if (preventDefault) event.preventDefault();
      if (stopPropagation) event.stopPropagation();

      callbackRef.current(event);
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    shortcut,
    preventDefault,
    stopPropagation,
    enableOnFormTags,
    enableOnContentEditable,
    requireActiveTab,
  ]);
}

export default useKeyboardShortcut;
