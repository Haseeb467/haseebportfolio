import nodemailer from "nodemailer";

const limits = { name: 80, email: 150, services: 160, project: 80, budget: 50, timeline: 50 };
const attempts = new Map();

function allowed(ip) {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.until <= now) attempts.delete(key);
  }
  if (!attempts.has(ip)) attempts.set(ip, { count: 0, until: now + 600000 });
  return ++attempts.get(ip).count <= 5;
}

function valid(data) {
  if (!data || data._honey) return false;
  for (const [key, max] of Object.entries(limits)) {
    const value = data[key];
    if (typeof value !== "string" || !value.trim() || value.length > max || /[\r\n\0]/.test(value))
      return false;
  }
  for (const [key, max] of Object.entries({ country: 100, website: 180, message: 1000 })) {
    const value = data[key] ?? "";
    if (typeof value !== "string" || value.length > max) return false;
  }
  return /^[a-z0-9._%+'-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(data.email);
}

export async function submit(request, config, client) {
  const respond = (status) =>
    Response.json({ success: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
  const fail = respond;
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  const limit = 12 * 1024;
  if (Number(request.headers.get("content-length")) > limit) return fail(413);
  const reader = request.body?.getReader();
  if (!reader) return fail(400);
  let data;
  try {
    const chunks = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return fail(413);
      }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail(400);
  }
  if (!valid(data)) return fail(400);
  const user = config.GMAIL_USER?.trim();
  const pass = config.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || pass?.length !== 16) return fail(503);
  if (!allowed(client)) return fail(429);

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 5000,
    socketTimeout: 12000,
  });
  try {
    const info = await transport.sendMail({
      from: { name: "Portfolio enquiries", address: user },
      to: user,
      replyTo: { name: data.name, address: data.email },
      subject: "Portfolio enquiry from " + data.name,
      text: [
        "Name: " + data.name,
        "Email: " + data.email,
        "Location: " + (data.country || "Not provided"),
        "Website: " + (data.website || "Not provided"),
        "",
        "Services: " + data.services,
        "Project: " + data.project,
        "Budget: " + data.budget,
        "Launch: " + data.timeline,
        "",
        data.message || "No message added",
      ].join("\n"),
    });
    if (!info.accepted?.length) return fail(502);
    return respond(200);
  } catch (error) {
    console.error("Contact delivery failed", error.code || "SMTP");
    return fail(502);
  }
}
