"use client";

import { useActionState, useRef, useState } from "react";
import { submitContact } from "../app/actions/contact";
import type { copy } from "../content/site";
import { emptyFields, initialContactState, type ContactState } from "../lib/contact";

type ContactCopy = typeof copy.contact;

export function ContactForm({ copy, available }: { copy: ContactCopy; available: boolean }) {
  const [fields, setFields] = useState(emptyFields);
  const submitting = useRef(false);
  const [state, submit, pending] = useActionState(async (previous: ContactState, data: FormData): Promise<ContactState> => {
    try {
      const result = await submitContact(previous, data);
      if (result.status === "success") setFields(emptyFields);
      return result;
    } catch {
      return { status: "failure" };
    } finally {
      submitting.current = false;
    }
  }, initialContactState);

  const invalid = Object.values(state.errors ?? {})[0];
  const status = pending ? copy.pending
    : !available ? copy.unavailable
    : state.status === "idle" ? ""
    : state.status === "invalid" ? (invalid ? copy[invalid] : "")
    : copy[state.status];

  function fieldProps(key: keyof typeof fields) {
    return {
      id: `contact-${key}`,
      name: key,
      value: fields[key],
      required: true,
      "aria-invalid": Boolean(state.errors?.[key]),
      "aria-describedby": state.errors?.[key] ? `error-${key}` : undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFields({ ...fields, [key]: event.target.value }),
    };
  }

  return (
    <form className="contact-form" action={submit} onSubmit={(event) => {
      if (submitting.current || !available) event.preventDefault();
      else submitting.current = true;
    }}>
      <fieldset disabled={pending || !available}>
        {(["name", "email", "message"] as const).map((key) => (
          <div className="form-field" key={key}>
            <label htmlFor={`contact-${key}`}>{copy[key]}</label>
            {key === "message" ? <textarea {...fieldProps(key)} rows={5} minLength={10} maxLength={3000} />
              : <input {...fieldProps(key)} type={key === "email" ? "email" : "text"}
                  autoComplete={key} maxLength={key === "email" ? 254 : 80} />}
            {state.errors?.[key] && <span className="field-error" id={`error-${key}`}>{copy[state.errors[key]]}</span>}
          </div>
        ))}
        <div hidden aria-hidden="true">
          <input type="text" name="companyWebsite" autoComplete="off" tabIndex={-1} />
        </div>
        <button type="submit" className="button">{pending ? copy.pending : copy.submit} <span aria-hidden="true">↗</span></button>
      </fieldset>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
