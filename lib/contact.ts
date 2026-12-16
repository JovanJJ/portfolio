export type ContactFields = { name: string; email: string; message: string };
export type ContactError = "invalidName" | "invalidEmail" | "invalidMessage";
export type ContactStatus = "idle" | "invalid" | "success" | "failure" | "unavailable" | "limit";
export type ContactState = { status: ContactStatus; errors?: Partial<Record<keyof ContactFields, ContactError>> };

export const emptyFields: ContactFields = { name: "", email: "", message: "" };
export const initialContactState: ContactState = { status: "idle" };

const emailPattern = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export async function processContact(
  data: FormData,
  send: ((fields: ContactFields) => Promise<boolean>) | null,
  takeAttempt: () => boolean,
): Promise<ContactState> {
  if (!send) return { status: "unavailable" };
  if (data.has("companyWebsite") && data.get("companyWebsite") !== "") return { status: "failure" };
  if (!takeAttempt()) return { status: "limit" };

  const rawName = data.get("name");
  const rawEmail = data.get("email");
  const rawMessage = data.get("message");
  const name = typeof rawName === "string" ? rawName.trim() : "";
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
  const message = typeof rawMessage === "string" ? rawMessage.trim() : "";

  const errors: NonNullable<ContactState["errors"]> = {};
  if (!name || name.length > 80 || /[\r\n]/.test(String(rawName))) errors.name = "invalidName";
  if (email.length > 254 || /[\r\n]/.test(String(rawEmail)) ||
    !emailPattern.test(email)) errors.email = "invalidEmail";
  if (message.length < 10 || message.length > 3000) errors.message = "invalidMessage";
  if (Object.keys(errors).length) return { status: "invalid", errors };

  try {
    return { status: await send({ name, email, message }) ? "success" : "failure" };
  } catch {
    console.error("Contact provider request failed.");
    return { status: "failure" };
  }
}
