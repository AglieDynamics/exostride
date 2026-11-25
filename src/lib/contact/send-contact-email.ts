import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";
import {
  contactIntentOptions,
  contactRegionLabels,
  type ContactIntent,
  type ContactRequest,
} from "./schema";

export function contactRecipientFor(intent: ContactIntent): string {
  return intent === "partnership" ? site.email.partners : site.email.sales;
}

function formatBody(request: ContactRequest): string {
  return [
    `Interest: ${contactIntentOptions[request.intent].subject}`,
    `Name: ${request.name}`,
    `Email: ${request.email}`,
    `Company: ${request.company || "—"}`,
    `Region: ${contactRegionLabels[request.region]}`,
    "",
    request.message || "(No message)",
  ].join("\n");
}

/**
 * Delivers a contact request to the ExoStride inbox via Resend.
 * Requires RESEND_API_KEY and CONTACT_FROM_EMAIL (a sender on a Resend-verified domain).
 */
export async function sendContactEmail(request: ContactRequest): Promise<{ ok: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY and CONTACT_FROM_EMAIL must be set to send contact requests.");
    return { ok: false };
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: contactRecipientFor(request.intent),
      replyTo: request.email,
      subject: `ExoStride — ${contactIntentOptions[request.intent].subject}`,
      text: formatBody(request),
    });

    if (error) {
      console.error(`[contact] Resend rejected the email (${error.name}): ${error.message}`);
      return { ok: false };
    }

    return { ok: true };
  } catch (cause) {
    console.error("[contact] Could not reach Resend.", cause);
    return { ok: false };
  }
}
