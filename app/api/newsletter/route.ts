import { NextResponse } from "next/server";

// TODO: Replace this stub with a real email provider integration.
// Options: ConvertKit, Mailchimp, Buttondown, Resend + custom list.
// Note: API routes are incompatible with `output: "export"` in next.config.ts.
// This stub is here for development. For production, use a serverless function
// or a form-based integration that doesn't require a Next.js API route
// (e.g., ConvertKit's embed form, or a Zapier/Make webhook URL).

export async function POST(request: Request) {
  try {
    const { email } = (await request.json()) as { email?: string };
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    // TODO: call your email provider's subscribe API here
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
