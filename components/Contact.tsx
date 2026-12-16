import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import { copy, site } from "../content/site";
import { getMailConfig } from "../lib/server/mail";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

async function ConfiguredForm() {
  await connection();
  return <ContactForm copy={copy.contact} available={Boolean(getMailConfig())} />;
}

export function Contact() {
  const { contact } = copy;
  return (
    <section id="contact" tabIndex={-1} className="page-section contact-layout" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">{contact.title}</h2>
        <p>{contact.intro}</p>
        <h3 className="contact-other">{contact.other}</h3>
        <div className="contact-socials" aria-label={contact.other}>
          <a className="contact-social-link" href={site.github} target="_blank" rel="noopener noreferrer"
            aria-label="GitHub">
            <Image src="/github-logo-6528_128.png" alt="" width={36} height={36} />
          </a>
          {site.linkedin && (
            <a className="contact-social-link" href={site.linkedin} target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn">
              <Image src="/linkedin-112_128.png" alt="" width={36} height={36} />
            </a>
          )}
          {site.publicEmail && (
            <div className="contact-email-control">
              <a className="contact-social-link" href={`mailto:${site.publicEmail}`}
                aria-label={`${contact.direct} · ${site.publicEmail}`}>
                <Image src="/google-gmail-black-24179_128.png" alt="" width={36} height={36} />
              </a>
              <div className="contact-email-popover">
                <span className="contact-email-address">{site.publicEmail}</span>
                <CopyEmailButton email={site.publicEmail} label={contact.copyEmail}
                  copiedLabel={contact.copiedEmail} copyAgainLabel={contact.copyEmailAgain}
                  errorLabel={contact.copyEmailError} />
              </div>
            </div>
          )}
        </div>
      </div>
      <Suspense fallback={<ContactForm copy={contact} available={false} />}>
        <ConfiguredForm />
      </Suspense>
    </section>
  );
}
