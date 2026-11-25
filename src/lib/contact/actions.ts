"use server";

import { z } from "zod";
import {
  contactRequestSchema,
  HONEYPOT_FIELD,
  type ContactField,
  type ContactFormState,
  type ContactFormValues,
} from "./schema";
import { contactRecipientFor, sendContactEmail } from "./send-contact-email";

const contactFields = contactRequestSchema.keyof().options;

function readField(formData: FormData, field: ContactField): string {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

function readValues(formData: FormData): ContactFormValues {
  return {
    intent: readField(formData, "intent"),
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    company: readField(formData, "company"),
    region: readField(formData, "region"),
    message: readField(formData, "message"),
  };
}

export async function submitContactRequest(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = readValues(formData);

  // Report success to bots that filled the honeypot so they don't retry; nothing is sent.
  if (formData.get(HONEYPOT_FIELD)) {
    return { status: "sent", name: values.name.trim() };
  }

  const parsed = contactRequestSchema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    const firstErrors: Partial<Record<ContactField, string>> = {};
    for (const field of contactFields) {
      const message = fieldErrors[field]?.[0];
      if (message) firstErrors[field] = message;
    }
    return { status: "invalid", values, fieldErrors: firstErrors };
  }

  const { ok } = await sendContactEmail(parsed.data);
  if (!ok) {
    return {
      status: "failed",
      values,
      message: `We couldn't send your request just now. Try again in a moment, or email ${contactRecipientFor(parsed.data.intent)} directly.`,
    };
  }

  return { status: "sent", name: parsed.data.name };
}
