import { useEffect, useCallback } from "react";

/**
 * Hook to register global keyboard shortcuts.
 * @param {Object} handlers - Map of key -> callback
 *   e.g. { j: () => moveDown(), k: () => moveUp(), a: () => approve() }
 */
export function useKeyboardShortcuts(handlers) {
  const onKeyDown = useCallback(
    (e) => {
      // Don't capture when typing in inputs, textareas, or contenteditable
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable) return;

      const key = e.key.toLowerCase();
      if (handlers[key]) {
        e.preventDefault();
        handlers[key](e);
      }
    },
    [handlers]
  );

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);
}
