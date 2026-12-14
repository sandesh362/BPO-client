import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "../../lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Allow several panels open at once (defaults to single-open behavior for clarity). */
  allowMultiple?: boolean;
  className?: string;
  defaultOpenId?: string;
}

/**
 * Accessible FAQ accordion: native buttons with aria-expanded/aria-controls,
 * smooth grid-rows height transition, and keyboard support via the buttons.
 */
export function Accordion({ items, allowMultiple = false, className, defaultOpenId }: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(defaultOpenId ? [defaultOpenId] : []),
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-white", className)}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        const buttonId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left text-[0.98rem] font-bold text-ink-900 transition-colors hover:bg-mist-50 sm:px-6"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full border border-line-strong bg-white text-slate-500 transition-all duration-300",
                    isOpen && "rotate-45 border-brand-500 bg-brand-500 text-white",
                  )}
                >
                  <Plus className="size-4" strokeWidth={2.4} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              // `inert` removes collapsed content from the tab order and the
              // accessibility tree while letting the height transition animate.
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[0.94rem] leading-relaxed text-slate-500 sm:px-6 sm:pr-14">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
