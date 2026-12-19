import test from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { submit } from "../lib/contact.mjs";
test("contact API keeps mail private and reports SMTP acceptance", async (t) => {
  const config = {};
  const base = "http://localhost";
  const owner = "owner@example.com";
  config.GMAIL_USER = owner;
  config.GMAIL_APP_PASSWORD = "";
  const brief = {
    name: "Demo",
    email: "visitor@example.com",
    services: "Web design, Backend development",
    project: "Web application",
    timeline: "Just planning ahead",
    budget: "Above $3,000",
    message: "Please build a dashboard.",
    to: "untrusted@example.com",
  };
  const post = (data) =>
    submit(
      new Request(base + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
      config,
      "local",
    );
  const sendMail = t.mock.fn(async () => ({ accepted: [owner] }));
  const transport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));

  assert.equal((await post({ ...brief, message: "x".repeat(13000) })).status, 413);
  assert.equal(
    (
      await submit(
        new Request(base, { method: "POST", headers: { "sec-fetch-site": "cross-site" } }),
        config,
        "local",
      )
    ).status,
    403,
  );
  assert.equal((await post(brief)).status, 503);
  config.GMAIL_APP_PASSWORD = "test test test test";
  assert.equal((await post({ ...brief, _honey: "spam" })).status, 400);
  assert.equal((await post({ ...brief, email: "bad@example.com\nCc: other@example.com" })).status, 400);
  assert.equal(sendMail.mock.callCount(), 0);
  assert.deepEqual(await (await post(brief)).json(), { success: true });
  assert.equal(transport.mock.calls[0].arguments[0].auth.pass, "testtesttesttest");
  const mail = sendMail.mock.calls[0].arguments[0];
  assert.equal(mail.to, owner);
  assert.equal(mail.from.address, owner);
  assert.equal(mail.replyTo.address, brief.email);
  assert.ok(mail.text.includes(brief.services) && mail.text.includes(brief.message));
  sendMail.mock.mockImplementation(async () => ({ accepted: [] }));
  assert.equal((await post(brief)).status, 502);
  await post(brief);
  await post(brief);
  await post(brief);
  assert.equal((await post(brief)).status, 429);
});
