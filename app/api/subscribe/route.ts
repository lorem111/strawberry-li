import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const rawEmail =
    typeof body === "object" && body !== null && "email" in body
      ? (body as { email?: unknown }).email
      : undefined;

  if (!rawEmail || typeof rawEmail !== "string") {
    return NextResponse.json(
      { error: "Email is required" },
      { status: 400 }
    );
  }

  const email = rawEmail.trim().toLowerCase();

  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Newsletter signups are temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();
  const endpoint = audienceId
    ? `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`
    : "https://api.resend.com/contacts";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        unsubscribed: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      // Treat already-subscribed conflict cleanly if Resend returns 409 or already-exists error
      if (response.status === 409 || /already\s+(exists|subscribed)/i.test(errorText)) {
        return NextResponse.json({
          success: true,
          alreadySubscribed: true,
          message: "You're already subscribed to Strawberry updates.",
        });
      }

      return NextResponse.json(
        { error: "Unable to complete subscription right now. Please try again shortly." },
        { status: 502 }
      );
    }

    const data = (await response.json()) as { id?: string };

    return NextResponse.json({
      success: true,
      alreadySubscribed: false,
      message: "Subscribed to Strawberry release notes and Android updates.",
      id: data.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach our subscription service. Please try again shortly." },
      { status: 502 }
    );
  }
}
