'use client';

import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/config/site.config';
import { getAccordionKeyAction } from '@/lib/accordion';

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    id: string
  ) => {
    const action = getAccordionKeyAction(e.key, index, items.length);
    if (!action) return;

    if (action.type === 'toggle') {
      e.preventDefault();
      toggleItem(id);
      return;
    }

    if (action.type === 'focus') {
      e.preventDefault();
      buttonRefs.current[action.nextIndex]?.focus();
    }
  };

  return (
    <div className="divide-y divide-surface-border overflow-hidden rounded-card border border-surface-border bg-white shadow-soft">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index, item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-600 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-brand-700' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 pt-0 text-sm leading-relaxed text-gray-600"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
