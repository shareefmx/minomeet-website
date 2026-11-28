export type AccordionKey = 'ArrowDown' | 'ArrowUp' | 'Home' | 'End' | 'Enter' | ' ';

/**
 * Computes the next focused index or toggle action for an accessible WAI-ARIA accordion.
 */
export function getAccordionKeyAction(
  key: string,
  currentIndex: number,
  totalItems: number
): { type: 'toggle' } | { type: 'focus'; nextIndex: number } | null {
  if (totalItems <= 0) return null;

  switch (key) {
    case 'Enter':
    case ' ':
      return { type: 'toggle' };
    case 'ArrowDown':
      return { type: 'focus', nextIndex: (currentIndex + 1) % totalItems };
    case 'ArrowUp':
      return {
        type: 'focus',
        nextIndex: (currentIndex - 1 + totalItems) % totalItems,
      };
    case 'Home':
      return { type: 'focus', nextIndex: 0 };
    case 'End':
      return { type: 'focus', nextIndex: totalItems - 1 };
    default:
      return null;
  }
}
