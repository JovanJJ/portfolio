"use client";

import { useState } from "react";

export function CopyEmailButton({ email, label, copiedLabel, copyAgainLabel, errorLabel }: {
  email: string;
  label: string;
  copiedLabel: string;
  copyAgainLabel: string;
  errorLabel: string;
}) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(copiedLabel);
    } catch {
      setStatus(errorLabel);
    }
  }

  return (
    <div className="contact-copy-control">
      <button className="contact-copy-button" type="button" onClick={copyEmail}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
        <span className={status === copiedLabel ? "contact-copy-default is-copied" : "contact-copy-default"}>
          {status === copiedLabel ? copiedLabel : label}
        </span>
        {status === copiedLabel && <span className="contact-copy-again">{copyAgainLabel}</span>}
      </button>
      {status === errorLabel && <span className="contact-copy-status" role="status">{status}</span>}
      {status === copiedLabel && <span className="sr-only" role="status" aria-live="polite">{status}</span>}
    </div>
  );
}
