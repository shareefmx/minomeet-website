import { describe, expect, test } from 'bun:test';
import { getAccordionKeyAction } from '../src/lib/accordion';

describe('FAQ accordion keyboard navigation', () => {
  test('toggles item on Enter and Space', () => {
    expect(getAccordionKeyAction('Enter', 0, 9)).toEqual({ type: 'toggle' });
    expect(getAccordionKeyAction(' ', 3, 9)).toEqual({ type: 'toggle' });
  });

  test('wraps ArrowDown and ArrowUp across items', () => {
    expect(getAccordionKeyAction('ArrowDown', 0, 9)).toEqual({
      type: 'focus',
      nextIndex: 1,
    });
    expect(getAccordionKeyAction('ArrowDown', 8, 9)).toEqual({
      type: 'focus',
      nextIndex: 0,
    });
    expect(getAccordionKeyAction('ArrowUp', 0, 9)).toEqual({
      type: 'focus',
      nextIndex: 8,
    });
  });

  test('jumps to first and last items on Home and End', () => {
    expect(getAccordionKeyAction('Home', 4, 9)).toEqual({
      type: 'focus',
      nextIndex: 0,
    });
    expect(getAccordionKeyAction('End', 2, 9)).toEqual({
      type: 'focus',
      nextIndex: 8,
    });
  });

  test('ignores unrelated keys', () => {
    expect(getAccordionKeyAction('Tab', 0, 9)).toBeNull();
    expect(getAccordionKeyAction('Escape', 0, 9)).toBeNull();
  });
});
