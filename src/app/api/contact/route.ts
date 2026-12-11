import { NextRequest, NextResponse } from "next/server";
import { validateContactForm, type ContactFormInput } from "@/lib/validation";
import { SITE_CONFIG } from "@/lib/utils";

// Simple in-memory rate limiter per IP (resets on server restart)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many requests. Please wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Partial<ContactFormInput> & {
      startedAt?: number;
      service?: string;
    };

    // Honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    // Timing spam check (reject instant bot submissions under 1.2s)
    if (
      typeof body.startedAt === "number" &&
      Date.now() - body.startedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please take a moment before submitting the form.",
        },
        { status: 400 }
      );
    }

    const input: ContactFormInput = {
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      subject: String(body.subject ?? ""),
      message: String(body.message ?? ""),
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // Optional email delivery via Resend if configured in environment variables
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: input.email.trim(),
          subject: `[Portfolio] ${input.subject.trim()}`,
          text: `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nService: ${String(body.service ?? "Not specified")}\nSubject: ${input.subject.trim()}\n\nMessage:\n${input.message.trim()}`,
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Unable to send your message right now. Please email directly at " +
              SITE_CONFIG.email,
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: Boolean(resendKey),
        message: resendKey
          ? "Thank you! Your message has been sent. I will get back to you soon."
          : "Thank you! Your enquiry has been received and validated.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
