import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_REQUEST_BYTES = 16 * 1024;

async function readJsonBody(request) {
  if (!request.body) throw new SyntaxError("Request body is empty.");

  const reader = request.body.getReader();
  const chunks = [];
  let byteLength = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      byteLength += value.byteLength;
      if (byteLength > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new RangeError("Request body is too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(byteLength);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function POST(request) {
  let payload;

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  }

  try {
    payload = await readJsonBody(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
    }
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Request body must be a JSON object." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || name.length > 120 || /[\r\n]/.test(name)) {
    return NextResponse.json(
      { error: "Name is required, must be 120 characters or fewer, and cannot contain line breaks." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (subject.length > 160) {
    return NextResponse.json({ error: "Subject must be 160 characters or fewer." }, { status: 400 });
  }

  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Message must be 10 to 5,000 characters long." },
      { status: 400 }
    );
  }

  const {
    SMTP_HOST,
    SMTP_USER,
    SMTP_PASSWORD,
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL
  } = process.env;
  const fromEmail = CONTACT_FROM_EMAIL?.trim() || SMTP_USER?.trim() || "";
  const smtpPort = Number(process.env.SMTP_PORT);
  const secureSetting = process.env.SMTP_SECURE;

  if (
    !SMTP_HOST ||
    !SMTP_USER ||
    !SMTP_PASSWORD ||
    !EMAIL_PATTERN.test(fromEmail) ||
    !EMAIL_PATTERN.test(CONTACT_TO_EMAIL || "") ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535 ||
    !["true", "false"].includes(secureSetting)
  ) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Please use the direct email address instead." },
      { status: 503 }
    );
  }

  const safeSubject = subject.replace(/[\r\n]+/g, " ").slice(0, 160);

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: smtpPort,
      secure: secureSetting === "true",
      requireTLS: secureSetting === "false",
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD
      }
    });

    await transport.sendMail({
      from: { name: "Portfolio Contact Form", address: fromEmail },
      to: CONTACT_TO_EMAIL,
      replyTo: { name, address: email },
      subject: `Portfolio message: ${safeSubject || name}`.slice(0, 200),
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${safeSubject || "(not provided)"}`,
        "",
        message
      ].join("\n")
    });

    return NextResponse.json({ message: "Thanks for your message. I'll get back to you soon." });
  } catch (error) {
    console.error("Contact form email delivery failed.", error);
    return NextResponse.json(
      { error: "Your message could not be sent right now. Please try again or use the direct email address." },
      { status: 502 }
    );
  }
}
