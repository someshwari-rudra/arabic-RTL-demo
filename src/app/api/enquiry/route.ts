import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
  locale?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullName = body.fullName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const locale = body.locale === "ar" ? "ar" : "en";

    if (!fullName || !phone || !email || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "All required fields must be completed.",
        },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid phone number format.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid email address format.",
        },
        { status: 400 }
      );
    }

    const referenceId = `INQ-${Date.now().toString(36).toUpperCase()}`;

    // Demo-only endpoint: logs sanitized metadata server-side without dispatching external mail.
    console.info("[Enquiry Demo Submission]", {
      referenceId,
      locale,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        mode: "demo",
        referenceId,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process enquiry payload.",
      },
      { status: 400 }
    );
  }
}
