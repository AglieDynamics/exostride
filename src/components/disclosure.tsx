"use client";

import { useId, useState, type ReactNode } from "react";

interface DisclosureProps {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Style hooks; the root also gets `data-open` while expanded. */
  classNames: { root: string; trigger: string; panel: string };
}

export function Disclosure({ summary, children, defaultOpen = false, classNames }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={classNames.root} data-open={open || undefined}>
      <button
        type="button"
        className={classNames.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        {summary}
      </button>
      <div id={panelId} className={classNames.panel} inert={!open}>
        <div>{children}</div>
      </div>
    </div>
  );
}
