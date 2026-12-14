import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const services = new Set(["Gardening", "Landscaping", "Tree services", "Waste removal", "Not sure yet"]);

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "The enquiry could not be read." }, { status: 400 });
  }

  if (text(body.company, 80)) {
    return NextResponse.json({ ok: true, message: "Thanks. Your enquiry has been sent." });
  }

  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const email = text(body.email, 160);
  const suburb = text(body.suburb, 80);
  const service = text(body.service, 40);
  const message = text(body.message, 4000);

  if (!name || !phone || !email || !suburb || !service || !message || !services.has(service)) {
    return NextResponse.json(
      { ok: false, message: "Please fill in name, phone, email, suburb, service, and message." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        message: "Enquiries cannot be emailed yet.",
      },
      { status: 503 },
    );
  }

  const from = process.env.RESEND_FROM || "Finesse Gardens <beth.t@example.com>";
  const to = process.env.ENQUIRY_TO || site.email;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Garden enquiry from ${name} in ${suburb}`,
        text: [
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Suburb: ${suburb}`,
          `Service: ${service}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "The enquiry could not be sent.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, message: "Thanks. Your enquiry has been sent." });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "The enquiry could not be sent.",
      },
      { status: 502 },
    );
  }
}
