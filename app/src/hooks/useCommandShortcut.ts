import { useEffect } from 'react';

export interface UseCommandShortcutOptions {
  onOpen: () => void;
  onEscape?: () => void;
  enabled?: boolean;
}

export function useCommandShortcut({
  onOpen,
  onEscape,
  enabled = true,
}: UseCommandShortcutOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpen();
        return;
      }

      if (event.key === 'Escape' && onEscape) {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpen, onEscape, enabled]);
}
