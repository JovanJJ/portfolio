import type { ContactFields } from "../contact";

const DEFAULT_CONTACT_TO = "jovanovicjovan796@gmail.com";

async function getRejectionCategory(response: Response) {
  let details = "";
  try {
    const body = await response.json();
    if (body && typeof body === "object") {
      const error = "error" in body ? body.error : body;
      if (error && typeof error === "object") {
        details = ["name", "message"].map((key) => key in error && typeof error[key] === "string" ? error[key] : "")
          .join(" ").toLowerCase();
      }
    }
  } catch {
    // Keep provider response details out of logs.
  }

  if (/from|sender/.test(details) && /invalid|verify|verified|domain/.test(details)) return "sender configuration";
  if (/reply.?to/.test(details)) return "reply-to address";
  if (/recipient|\bto\b/.test(details) && /invalid|verify|verified|domain|not allowed/.test(details)) return "recipient configuration";
  if (/api key|unauthorized|permission|forbidden/.test(details)) return "API key permissions";
  return "request validation";
}

export function getMailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim();
  const to = process.env.CONTACT_TO?.trim() || DEFAULT_CONTACT_TO;
  return apiKey && from && to ? { apiKey, from, to } : null;
}

export async function sendMail(
  config: NonNullable<ReturnType<typeof getMailConfig>>,
  fields: ContactFields,
  request = fetch,
) {
  const response = await request("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(8_000),
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: fields.email,
      subject: "Portfolio contact",
      text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
    }),
  });

  if (!response.ok) {
    const category = await getRejectionCategory(response);
    console.error("Contact provider rejected the request: HTTP %d (%s).", response.status, category);
    return false;
  }

  const result = await response.json();
  return Boolean(result && !result.error && typeof result.id === "string" && result.id.trim());
}
