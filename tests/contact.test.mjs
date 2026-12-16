import assert from "node:assert/strict";
import { test } from "node:test";
import { processContact } from "../lib/contact.ts";
import { sendMail } from "../lib/server/mail.ts";
import { takeContactAttempt } from "../lib/server/rate-limit.ts";

const valid = { name: "Jovan Jovanović", email: "visitor@example.test", message: "Hello there" };
const config = { apiKey: "test-key", from: "sender@example.test", to: "owner@example.test" };
const allow = () => true;

function form(overrides = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ ...valid, ...overrides })) data.set(key, value);
  return data;
}

test("validates text, lengths and line breaks on the server", async () => {
  const never = async () => assert.fail("Unexpected delivery");
  const cases = [
    [{ name: "   " }, "name", "invalidName"],
    [{ name: "x".repeat(81) }, "name", "invalidName"],
    [{ name: "Jovan\n" }, "name", "invalidName"],
    [{ email: "visitor" }, "email", "invalidEmail"],
    [{ email: "visitor@example-.test" }, "email", "invalidEmail"],
    [{ email: "visitor@example.test\n" }, "email", "invalidEmail"],
    [{ message: "x".repeat(9) }, "message", "invalidMessage"],
    [{ message: "x".repeat(3001) }, "message", "invalidMessage"],
    [{ message: new Blob(["file upload instead of text"]) }, "message", "invalidMessage"],
  ];
  for (const [fields, key, error] of cases) {
    assert.deepEqual(await processContact(form(fields), never, allow), { status: "invalid", errors: { [key]: error } });
  }
  for (const size of [10, 3000]) {
    const message = "x".repeat(size);
    const result = await processContact(form({ name: ` ${valid.name} `, message }), async (fields) => {
      assert.deepEqual(fields, { ...valid, message });
      return true;
    }, allow);
    assert.equal(result.status, "success");
  }
});

test("blocks missing configuration, honeypot entries and excessive attempts before delivery", async () => {
  const never = async () => assert.fail("Unexpected delivery");
  assert.equal((await processContact(form(), null, allow)).status, "unavailable");
  assert.equal((await processContact(form({ companyWebsite: "bot" }), never, allow)).status, "failure");
  assert.equal((await processContact(form(), never, () => false)).status, "limit");
  for (let i = 0; i < 5; i++) assert.equal(takeContactAttempt("source", 0), true);
  assert.equal(takeContactAttempt("source", 599999), false);
  assert.equal(takeContactAttempt("other", 599999), true);
  assert.equal(takeContactAttempt("source", 600000), true);
});

test("uses fixed mail routing and only accepts a successful provider acknowledgment", async (context) => {
  context.mock.method(console, "error", () => {});
  const request = context.mock.fn(async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(options.method, "POST");
    assert.ok(options.signal instanceof AbortSignal);
    assert.deepEqual(JSON.parse(options.body), {
      from: config.from, to: [config.to], reply_to: valid.email, subject: "Portfolio contact",
      text: `Name: ${valid.name}\nEmail: ${valid.email}\n\n${valid.message}`,
    });
    return Response.json({ id: "test-message" });
  });
  const result = await processContact(form({ to: "override@example.test" }),
    (fields) => sendMail(config, fields, request), allow);
  assert.deepEqual(result, { status: "success" });
  assert.equal(request.mock.callCount(), 1);
  for (const reply of [
    async () => Response.json({ id: "test", error: { message: "rejected" } }),
    async () => Response.json({ message: "rejected" }, { status: 400 }),
    async () => Response.json({}),
    async () => { throw new DOMException("Timeout", "TimeoutError"); },
    async () => { throw new Error("Network failure"); },
  ]) {
    assert.equal((await processContact(form(), (fields) => sendMail(config, fields, reply), allow)).status, "failure");
  }
});
