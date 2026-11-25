"use client";

import { createContext, useContext, useState, type ComponentProps, type ReactNode } from "react";
import type { ContactIntent } from "@/lib/contact/schema";

interface ContactIntentContextValue {
  intent: ContactIntent;
  setIntent: (intent: ContactIntent) => void;
}

const ContactIntentContext = createContext<ContactIntentContextValue | null>(null);

/** Lets "Book a demo" / "Reserve yours" links anywhere on the page preselect the contact form. */
export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<ContactIntent>("demo");
  return <ContactIntentContext value={{ intent, setIntent }}>{children}</ContactIntentContext>;
}

export function useContactIntent(): ContactIntentContextValue {
  const context = useContext(ContactIntentContext);
  if (!context) {
    throw new Error("useContactIntent must be used inside <ContactIntentProvider>.");
  }
  return context;
}

type ContactLinkProps = Omit<ComponentProps<"a">, "href"> & { intent: ContactIntent };

export function ContactLink({ intent, onClick, ...props }: ContactLinkProps) {
  const { setIntent } = useContactIntent();
  return (
    <a
      href="#contact"
      {...props}
      onClick={(event) => {
        setIntent(intent);
        onClick?.(event);
      }}
    />
  );
}
