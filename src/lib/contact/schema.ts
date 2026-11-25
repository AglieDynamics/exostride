import { z } from "zod";

export const CONTACT_INTENTS = ["demo", "reserve", "partnership"] as const;
export type ContactIntent = (typeof CONTACT_INTENTS)[number];

export const contactIntentOptions: Record<ContactIntent, { label: string; subject: string }> = {
  demo: { label: "Business demo", subject: "Book a business demo" },
  reserve: { label: "Reserve a T-1000", subject: "Reserve a T-1000" },
  partnership: { label: "Partnership", subject: "Partnership" },
};

export const CONTACT_REGIONS = ["gcc", "balkans-cee", "hk-sea", "other"] as const;
export type ContactRegion = (typeof CONTACT_REGIONS)[number];

export const contactRegionLabels: Record<ContactRegion, string> = {
  gcc: "GCC",
  "balkans-cee": "Western Balkans & CEE",
  "hk-sea": "Hong Kong & Southeast Asia",
  other: "Other",
};

/** Hidden field that people never fill in; bots that auto-complete every input do. */
export const HONEYPOT_FIELD = "website";

export const contactRequestSchema = z.object({
  intent: z.enum(CONTACT_INTENTS, "Choose what you're interested in."),
  name: z
    .string()
    .trim()
    .min(1, "Add your name so we know who to reply to.")
    .max(120, "Keep your name under 120 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Add your email so we can reply.")
    .max(254, "That email is too long. Check it and try again.")
    .pipe(z.email("Enter a valid email, like name@company.com.")),
  company: z.string().trim().max(160, "Keep the company name under 160 characters."),
  region: z.enum(CONTACT_REGIONS, "Choose a region."),
  message: z.string().trim().max(4000, "Keep your message under 4,000 characters."),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactField = keyof ContactRequest;

/** Raw submitted values, echoed back so the form keeps the visitor's input after a failed send. */
export type ContactFormValues = Record<ContactField, string>;

export type ContactFormState =
  | { status: "idle" }
  | {
      status: "invalid";
      values: ContactFormValues;
      fieldErrors: Partial<Record<ContactField, string>>;
    }
  | { status: "failed"; values: ContactFormValues; message: string }
  | { status: "sent"; name: string };
