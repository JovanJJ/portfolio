"use server";

import { isIP } from "node:net";
import { headers } from "next/headers";
import { processContact, type ContactState } from "../../lib/contact";
import { getMailConfig, sendMail } from "../../lib/server/mail";
import { takeContactAttempt } from "../../lib/server/rate-limit";

export async function submitContact(_previous: ContactState, data: FormData): Promise<ContactState> {
  const config = getMailConfig();
  if (!config) return { status: "unavailable" };
  const trustedHeader = process.env.CONTACT_TRUSTED_IP_HEADER;
  const address = trustedHeader ? (await headers()).get(trustedHeader)?.trim() : undefined;
  const source = address && isIP(address) ? address : "shared";
  return processContact(data, (fields) => sendMail(config, fields), () => takeContactAttempt(source));
}
