"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { site } from "@/content/site";
import { submitContactRequest } from "@/lib/contact/actions";
import {
  CONTACT_INTENTS,
  CONTACT_REGIONS,
  contactIntentOptions,
  contactRegionLabels,
  HONEYPOT_FIELD,
  type ContactField,
  type ContactFormState,
} from "@/lib/contact/schema";
import { ArrowRightIcon } from "./arrow-icon";
import { useContactIntent } from "./contact-intent";
import styles from "./contact-form.module.css";

const initialState: ContactFormState = { status: "idle" };

const fieldId = (field: ContactField) => `contact-${field}`;
const errorId = (field: ContactField) => `contact-${field}-error`;
const messageHintId = "contact-message-hint";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactRequest, initialState);
  const { intent, setIntent } = useContactIntent();
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    } else if (state.status === "sent") {
      confirmationRef.current?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={confirmationRef} className={styles.confirmation} role="status" tabIndex={-1}>
        <h3>{state.name ? `Thanks, ${state.name}.` : "Thanks."} Your request is on its way.</h3>
        <p>
          We reply within two working days. Need us sooner? Email{" "}
          <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>.
        </p>
      </div>
    );
  }

  // Dispatch the action ourselves instead of letting React run the form action: React resets the form
  // after an action, which would drop the typed values and the intent preselected by a CTA link.
  // `action` stays on the form so it still submits without JavaScript.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  // Echoed values repopulate the fields when the page is re-rendered after a no-JavaScript submit.
  const values = state.status === "idle" ? undefined : state.values;
  const errors = state.status === "invalid" ? state.fieldErrors : {};

  const describedBy = (field: ContactField, hintId?: string) =>
    [hintId, errors[field] && errorId(field)].filter(Boolean).join(" ") || undefined;

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={errorId(field)} className={styles.error}>
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={submit}
      className={styles.form}
      noValidate
      aria-busy={pending}
    >
      <fieldset className={styles.intents}>
        <legend className="sr-only">I&apos;m interested in</legend>
        {CONTACT_INTENTS.map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="intent"
              value={value}
              checked={intent === value}
              onChange={() => setIntent(value)}
            />
            <span>{contactIntentOptions[value].label}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.field}>
        <label htmlFor={fieldId("name")}>Name</label>
        <input
          id={fieldId("name")}
          name="name"
          required
          autoComplete="name"
          spellCheck={false}
          defaultValue={values?.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
        />
        {fieldError("name")}
      </div>

      <div className={styles.field}>
        <label htmlFor={fieldId("email")}>Email</label>
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          required
          autoComplete="email"
          spellCheck={false}
          placeholder="name@company.com"
          defaultValue={values?.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
        />
        {fieldError("email")}
      </div>

      <div className={styles.field}>
        <label htmlFor={fieldId("company")}>
          Company <span className={styles.optional}>(optional)</span>
        </label>
        <input
          id={fieldId("company")}
          name="company"
          autoComplete="organization"
          defaultValue={values?.company}
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={describedBy("company")}
        />
        {fieldError("company")}
      </div>

      <div className={styles.field}>
        <label htmlFor={fieldId("region")}>Region</label>
        <select
          id={fieldId("region")}
          name="region"
          defaultValue={values?.region ?? CONTACT_REGIONS[0]}
          aria-invalid={errors.region ? true : undefined}
          aria-describedby={describedBy("region")}
        >
          {CONTACT_REGIONS.map((region) => (
            <option key={region} value={region}>
              {contactRegionLabels[region]}
            </option>
          ))}
        </select>
        {fieldError("region")}
      </div>

      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor={fieldId("message")}>
          Message <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          defaultValue={values?.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message", messageHintId)}
        />
        <p id={messageHintId} className={styles.hint}>
          Team size, tasks, timing — anything that helps.
        </p>
        {fieldError("message")}
      </div>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "failed" && (
        <p className={styles.formError} role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={pending}>
        {pending ? "Sending…" : "Send request"}
        {!pending && <ArrowRightIcon />}
      </button>

      <p className={styles.note}>
        Prefer email? Write to <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a> or{" "}
        <a href={`mailto:${site.email.partners}`}>{site.email.partners}</a>.
      </p>
    </form>
  );
}
